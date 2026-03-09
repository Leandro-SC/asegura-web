const { src, dest, parallel, series, watch } = require('gulp');
const sass = require('gulp-sass')(require('dart-sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const postcss = require('gulp-postcss');
const terser = require('gulp-terser');
const fileInclude = require('gulp-file-include');
const htmlmin = require('gulp-htmlmin');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del = require('del');
const path = require('path');

// Rutas
const paths = {
    scss: 'src/scss/**/*.scss',
    scssMain: 'src/scss/app.scss',
    js: 'src/js/**/*.js',
    jsMain: 'src/js/main.js',
    html: 'src/html/**/*.html',
    images: 'src/images/**/*',
    build: 'build'
};

// Limpiar build
function clean() {
    return del([paths.build]);
}

// Compilar SCSS
function compileSCSS() {
    return src(paths.scssMain)
        .pipe(sourcemaps.init())
        .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
        .pipe(postcss([autoprefixer(), cssnano({ preset: 'default' })]))
        .pipe(sourcemaps.write('.'))
        .pipe(dest(path.join(paths.build, 'css')));
}

// Minificar JavaScript
function minifyJS() {
    return src(paths.jsMain)
        .pipe(sourcemaps.init())
        .pipe(terser())
        .pipe(sourcemaps.write('.'))
        .pipe(dest(path.join(paths.build, 'js')));
}

// Procesar HTML con includes
function processHTML() {
    return src(paths.html)
        .pipe(fileInclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(htmlmin({
            collapseWhitespace: true,
            removeComments: true,
            minifyCSS: true,
            minifyJS: true
        }))
        .pipe(dest(paths.build));
}

// Copiar imágenes
function copyImages() {
    return src(paths.images)
        .pipe(imagemin([
            imagemin.mozjpeg({ quality: 80 }),
            imagemin.optipng(),
            imagemin.svgo()
        ]))
        .pipe(dest(path.join(paths.build, 'img')));
}

// Crear directorios necesarios
function createDirs() {
    const fs = require('fs');
    const dirs = [
        path.join(paths.build, 'css'),
        path.join(paths.build, 'js'),
        path.join(paths.build, 'img', 'placeholders')
    ];
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
    return Promise.resolve();
}

// Watch task
function watchFiles() {
    watch(paths.scss, compileSCSS);
    watch(paths.js, minifyJS);
    watch(paths.html, processHTML);
    watch(paths.images, copyImages);
}

// Export tasks
exports.clean = clean;
exports.build = series(clean, createDirs, parallel(compileSCSS, minifyJS, processHTML, copyImages));
exports.watch = watchFiles;
exports.default = series(clean, createDirs, parallel(compileSCSS, minifyJS, processHTML, copyImages), watchFiles);

