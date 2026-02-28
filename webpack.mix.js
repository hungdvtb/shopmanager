const mix = require('laravel-mix');


var CaseSensitivePathsPlugin = require('case-sensitive-paths-webpack-plugin');
var VuetifyLoaderPlugin = require('vuetify-loader/lib/plugin')
var webpackConfig = {
    plugins: [
        new CaseSensitivePathsPlugin(),
        new VuetifyLoaderPlugin()
        // other plugins ...
    ]
    // other webpack config ...
}
mix.webpackConfig(webpackConfig);
/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

//mix.js('resources/js/app.js', 'public/js')
  //  .sass('resources/sass/app.scss', 'public/css');
mix.js('resources/js/main.js', 'public/js');
mix.js('resources/js/manager.js', 'public/js');
 mix.js('resources/js/user.js', 'public/js');
// mix.js('resources/js/list.js', 'public/js');
// mix.js('resources/js/report.js', 'public/js');

//mix.js('resources/js/admin.js', 'public/js')
   // .sass('resources/sass/admin.scss', 'public/css');
if (mix.inProduction()) {
    mix.version();
}
