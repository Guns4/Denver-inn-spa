#!/usr/bin/env node
/**
 * Image Optimization Script - Using Sharp (Lightweight Alternative)
 * Compresses gallery images (JPG/WebP) to reduce file size by 30-50%
 * 
 * Installation:
 * npm install sharp --save-dev
 * 
 * Usage:
 * node scripts/optimize-images-sharp.js
 */

const fs = require('fs');
const path = require('path');

let sharp;
try {
    sharp = require('sharp');
} catch (e) {
    console.error('❌ Sharp not found. Install it with:');
    console.error('   npm install sharp --save-dev');
    process.exit(1);
}

const GALLERY_DIRS = [
    path.join(__dirname, '../public/images/rooms'),
    path.join(__dirname, '../public/images/club'),
    path.join(__dirname, '../public/images/spa'),
];

async function optimizeImages() {
    console.log('🖼️  Starting image optimization with Sharp...\n');

    let totalOriginal = 0;
    let totalCompressed = 0;
    let filesProcessed = 0;

    for (const dir of GALLERY_DIRS) {
        if (!fs.existsSync(dir)) {
            console.warn(`⚠️  Directory not found: ${dir}`);
            continue;
        }

        const files = fs.readdirSync(dir);
        const imageFiles = files.filter(f => /\.(jpg|jpeg|webp)$/i.test(f) && !f.endsWith('.bak'));

        if (imageFiles.length === 0) {
            console.log(`📁 ${path.basename(dir)}: No images found`);
            continue;
        }

        console.log(`\n📁 Processing ${path.basename(dir)}/ (${imageFiles.length} files)`);
        console.log('─'.repeat(60));

        for (const file of imageFiles) {
            const fullPath = path.join(dir, file);
            const ext = path.extname(file).toLowerCase();

            try {
                const stats = fs.statSync(fullPath);
                const originalSize = stats.size;

                // Backup original
                const backupPath = fullPath + '.bak';
                if (!fs.existsSync(backupPath)) {
                    fs.copyFileSync(fullPath, backupPath);
                }

                // Optimize based on file type
                if (ext === '.jpg' || ext === '.jpeg') {
                    await optimizeJPGWithSharp(fullPath);
                } else if (ext === '.webp') {
                    await optimizeWebPWithSharp(fullPath);
                }

                const newStats = fs.statSync(fullPath);
                const compressedSize = newStats.size;
                const savings = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);
                const ratio = (compressedSize / 1024).toFixed(1);
                const origRatio = (originalSize / 1024).toFixed(1);

                console.log(`  ✓ ${file}`);
                console.log(`    ${origRatio} KB → ${ratio} KB (${savings}% saved)`);

                totalOriginal += originalSize;
                totalCompressed += compressedSize;
                filesProcessed++;
            } catch (error) {
                console.error(`  ✗ Failed to optimize ${file}: ${error.message}`);
            }
        }
    }

    // Summary
    console.log('\n' + '═'.repeat(60));
    console.log('📊 Optimization Summary');
    console.log('═'.repeat(60));
    console.log(`Files processed: ${filesProcessed}`);
    console.log(`Total size before: ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Total size after:  ${(totalCompressed / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Total saved:       ${((totalOriginal - totalCompressed) / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Average savings:   ${((totalOriginal - totalCompressed) / totalOriginal * 100).toFixed(1)}%`);
    console.log('\n✅ Image optimization complete!');
    console.log('💡 Backups saved with .bak extension if you need to restore original images.\n');
}

async function optimizeJPGWithSharp(filePath) {
    const buffer = fs.readFileSync(filePath);
    const optimized = await sharp(buffer)
        .jpeg({ quality: 75, progressive: true })
        .toBuffer();
    fs.writeFileSync(filePath, optimized);
}

async function optimizeWebPWithSharp(filePath) {
    const buffer = fs.readFileSync(filePath);
    const optimized = await sharp(buffer)
        .webp({ quality: 75 })
        .toBuffer();
    fs.writeFileSync(filePath, optimized);
}

// Run optimization
optimizeImages().catch(error => {
    console.error('Error during optimization:', error.message);
    process.exit(1);
});
