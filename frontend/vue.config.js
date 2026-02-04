module.exports = {
	transpileDependencies: ['vue-quill-editor'],
	productionSourceMap: false,
	configureWebpack: {
		performance: {
			maxEntrypointSize: 512000,
			maxAssetSize: 512000
		}
	},
	chainWebpack: config => {
		config.module
			.rule('vue')
			.use('vue-loader')
			.loader('vue-loader')
			.tap(options => {
				options.compilerOptions = {
					whitespace: 'preserve'
				}
				return options
			})
	}
}
