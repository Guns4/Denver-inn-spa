#!/usr/bin/env node
/**
 * Image Optimization Script
 * Compresses gallery images (JPG/WebP) to reduce file size by 30-50%
 * while maintaining visual quality
 * 
 * Usage: node scripts/optimize-images.js
 * Requirements: ImageMagick/GraphicsMagick must be installed
 * 
 * For Windows: Install ImageMagick from https://imagemagick.org/
 * For macOS: brew install imagemagick
 * For Linux: sudo apt-get install imagemagick
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const GALLERY_DIRS = [
    path.join(__dirname, '../public/images/rooms'),
    path.join(__dirname, '../public/images/club'),
    path.join(__dirname, '../public/images/spa'),
];

const COMPRESSION_SETTINGS = {
    jpg: {
        quality: 75,
        strip: true,
        interlace: 'Plane',
    },
    webp: {
        quality: 75,
        method: 6,
    },
};

async function optimizeImages() {
    console.log('🖼️  Starting image optimization...\n');

    let totalOriginal = 0;
    let totalCompressed = 0;
    let filesProcessed = 0;

    for (const dir of GALLERY_DIRS) {
        if (!fs.existsSync(dir)) {
            console.warn(`⚠️  Directory not found: ${dir}`);
            continue;
        }

        const files = fs.readdirSync(dir);
        const imageFiles = files.filter(f => /\.(jpg|jpeg|webp)$/i.test(f));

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
                    optimizeJPG(fullPath);
                } else if (ext === '.webp') {
                    optimizeWebP(fullPath);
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

function optimizeJPG(filePath) {
    const cmd = `magick "${filePath}" -quality ${COMPRESSION_SETTINGS.jpg.quality} -strip -interlace ${COMPRESSION_SETTINGS.jpg.interlace} "${filePath}"`;
    try {
        execSync(cmd, { stdio: 'pipe' });
    } catch (error) {
        // Fallback to ImageMagick convert
        try {
            const fallback = `convert "${filePath}" -quality ${COMPRESSION_SETTINGS.jpg.quality} -strip "${filePath}"`;
            execSync(fallback, { stdio: 'pipe' });
        } catch (e) {
            throw new Error('ImageMagick not found. Please install it: https://imagemagick.org/');
        }
    }
}

function optimizeWebP(filePath) {
    const tempOutput = filePath + '.tmp';
    const cmd = `cwebp "${filePath}" -q ${COMPRESSION_SETTINGS.webp.quality} -m 6 -o "${tempOutput}"`;
    try {
        execSync(cmd, { stdio: 'pipe' });
        fs.renameSync(tempOutput, filePath);
    } catch (error) {
        // Fallback to ImageMagick if cwebp not available
        try {
            const fallback = `magick "${filePath}" -quality ${COMPRESSION_SETTINGS.webp.quality} "${filePath}"`;
            execSync(fallback, { stdio: 'pipe' });
        } catch (e) {
            throw new Error('cwebp or ImageMagick not found');
        }
    }
}

// Run optimization
optimizeImages().catch(error => {
    console.error('Error during optimization:', error.message);
    process.exit(1);
});
