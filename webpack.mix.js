// webpack.mix.js

let mix = require('laravel-mix');

mix.setPublicPath('public')
    .js('resources/js/app.js', 'js/app.js')
    .sass('resources/scss/app.scss', 'css/app.css');