<template>
	<view class="app">
		<view class="app-container">
			<!-- 页面内容 -->
		</view>
	</view>
</template>

<script>
	export default {
		onLaunch: function() {
			console.log('应用启动')
		},
		onShow: function() {
			console.log('应用展示')
		},
		onHide: function() {
			console.log('应用隐藏')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共的开始*/
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	html,
	body {
		background: #f8f8f8;
	}

	.app {
		width: 100%;
		min-height: 100vh;
	}

	.app-container {
		width: 100%;
		min-height: 100vh;
	}

	/* 基础颜色 */
	$primary-color: #1890ff;
	$success-color: #52c41a;
	$warning-color: #faad14;
	$danger-color: #f5222d;
	$info-color: #1890ff;

	/* 全局样式 */
	view {
		flex-direction: column;
		flex-shrink: 0;
		flex-grow: 0;
		flex-basis: auto;
		align-items: stretch;
		border: 0 solid black;
	}

	scroll-view {
		flex: 1;
	}

	/*每个页面公共的结束*/
</style>
