<template>
	<view class="video-page">
		<!-- 选项卡 -->
		<view class="tabs">
			<view class="tab-item" :class="{active: activeTab === 'list'}" @click="activeTab = 'list'">
				<text>分析记录</text>
			</view>
			<view class="tab-item" :class="{active: activeTab === 'upload'}" @click="activeTab = 'upload'">
				<text>上传分析</text>
			</view>
		</view>

		<!-- 分析记录列表 -->
		<view v-if="activeTab === 'list'" class="content">
			<view v-if="analysisList.length > 0" class="analysis-list">
				<view v-for="item in analysisList" :key="item.id" class="analysis-card" @click="viewAnalysis(item.id)">
					<image :src="item.thumbnail" class="card-image"></image>
					<view class="card-content">
						<view class="card-title">{{ item.title }}</view>
						<view class="card-action">{{ item.action }}</view>
						<view class="card-meta">
							<view class="score">评分: {{ item.score }}/100</view>
							<view class="time">{{ item.time }}</view>
						</view>
						<view class="card-tags">
							<view v-for="tag in item.issues" :key="tag" class="tag">{{ tag }}</view>
						</view>
					</view>
					<view class="card-arrow">›</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<view class="empty-icon">📹</view>
				<view class="empty-text">还没有分析记录</view>
				<button class="btn-primary" @click="activeTab = 'upload'">上传视频分析</button>
			</view>
		</view>

		<!-- 上传分析 -->
		<view v-if="activeTab === 'upload'" class="content">
			<view class="upload-section">
				<view class="section-title">选择要分析的动作</view>
				<view class="action-grid">
					<view v-for="action in actions" :key="action.value" class="action-item" :class="{selected: selectedAction === action.value}" @click="selectedAction = action.value">
						<view class="action-icon">{{ action.icon }}</view>
						<view class="action-name">{{ action.label }}</view>
					</view>
				</view>

				<view class="section-title">上传视频</view>
				<view class="upload-box" @click="selectVideo">
					<view v-if="!uploadedVideo" class="upload-content">
						<view class="upload-icon">📱</view>
						<view class="upload-text">点击选择视频</view>
						<view class="upload-hint">支持mp4格式，最大500MB</view>
					</view>
					<view v-else class="uploaded-content">
						<view class="uploaded-icon">✓</view>
						<view class="uploaded-name">{{ uploadedVideo.name }}</view>
						<view class="uploaded-size">{{ (uploadedVideo.size / 1024 / 1024).toFixed(2) }}MB</view>
						<view class="change-video" @click.stop="selectVideo">更换视频</view>
					</view>
				</view>

				<button class="btn-submit" :disabled="!uploadedVideo" @click="submitAnalysis">
					{{ uploading ? '分析中...' : '开始分析' }}
				</button>
				<view class="tips">
					💡 <text>确保背景光线充足，完整录制整个动作过程</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapMutations } from 'vuex'

	export default {
		name: 'VideoAnalysis',
		data() {
			return {
				activeTab: 'list',
				selectedAction: 'smash',
				uploadedVideo: null,
				uploading: false,
				actions: [
					{ value: 'smash', label: '杀球', icon: '💥' },
					{ value: 'clear', label: '高远球', icon: '📈' },
					{ value: 'drop', label: '吊球', icon: '📉' },
					{ value: 'net', label: '放网', icon: '🕸️' },
					{ value: 'lift', label: '挑球', icon: '⬆️' },
					{ value: 'drive', label: '快速球', icon: '🚀' }
				],
				analysisList: [
					{
						id: '1',
						title: '杀球技术分析',
						action: '杀球',
						thumbnail: 'https://via.placeholder.com/120x100',
						score: 85,
						issues: ['摆臂不够充分', '转体不足'],
						time: '2024-01-10'
					},
					{
						id: '2',
						title: '高远球教学',
						action: '高远球',
						thumbnail: 'https://via.placeholder.com/120x100',
						score: 78,
						issues: ['击球点偏低'],
						time: '2024-01-08'
					},
					{
						id: '3',
						title: '放网技巧',
						action: '放网',
						thumbnail: 'https://via.placeholder.com/120x100',
						score: 92,
						issues: [],
						time: '2024-01-05'
					}
				]
			}
		},
		computed: {
			...mapState(['videoAnalysis'])
		},
		methods: {
			...mapMutations(['addVideoAnalysis']),
			selectVideo() {
				uni.chooseVideo({
					sourceType: ['album', 'camera'],
					maxDuration: 300,
					success: (res) => {
						this.uploadedVideo = {
							path: res.tempFilePath,
							name: 'video_' + Date.now() + '.mp4',
							size: res.size || 0,
							duration: res.duration
						}
					}
				})
			},
			async submitAnalysis() {
				if (!this.uploadedVideo) {
					uni.showToast({
						title: '请先选择视频',
						icon: 'none'
					})
					return
				}

				this.uploading = true

				// 模拟上传和分析过程
				setTimeout(() => {
					const analysisResult = {
						id: Date.now().toString(),
						title: `${this.getActionLabel(this.selectedAction)}分析`,
						action: this.getActionLabel(this.selectedAction),
						thumbnail: 'https://via.placeholder.com/120x100',
						score: Math.floor(Math.random() * 30 + 70),
						issues: this.generateIssues(),
						time: new Date().toLocaleDateString()
					}

					this.analysisList.unshift(analysisResult)
					this.addVideoAnalysis(analysisResult)
					this.uploading = false
					this.uploadedVideo = null

					uni.showToast({
						title: '分析完成',
						icon: 'success'
					})

					// 跳转到分析结果
					setTimeout(() => {
						uni.navigateTo({
							url: `/pages/video/analysis?id=${analysisResult.id}`
						})
					}, 500)
				}, 3000)
			},
			getActionLabel(value) {
				const action = this.actions.find(a => a.value === value)
				return action ? action.label : ''
			},
			generateIssues() {
				const issues = [
					'摆臂不够充分',
					'转体不足',
					'击球点偏低',
					'步伐不稳定',
					'身体重心偏高'
				]
				const count = Math.floor(Math.random() * 3)
				return issues.slice(0, count)
			},
			viewAnalysis(id) {
				uni.navigateTo({
					url: `/pages/video/analysis?id=${id}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.video-page {
		background: #f8f8f8;
		min-height: 100vh;
	}

	/* 选项卡 */
	.tabs {
		display: flex;
		background: white;
		border-bottom: 1px solid #eee;
		sticky: top;
		top: 0;
		z-index: 100;

		.tab-item {
			flex: 1;
			padding: 15px;
			text-align: center;
			border-bottom: 2px solid transparent;
			color: #999;
			font-size: 14px;
			font-weight: 500;

			&.active {
				color: #667eea;
				border-bottom-color: #667eea;
			}
		}
	}

	/* 内容区 */
	.content {
		padding: 15px;
	}

	/* 分析列表 */
	.analysis-list {
		.analysis-card {
			background: white;
			border-radius: 12px;
			margin-bottom: 15px;
			display: flex;
			overflow: hidden;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

			.card-image {
				width: 120px;
				height: 100px;
				object-fit: cover;
			}

			.card-content {
				flex: 1;
				padding: 12px;
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.card-title {
					font-size: 14px;
					font-weight: bold;
					color: #333;
					margin-bottom: 5px;
				}

				.card-action {
					font-size: 12px;
					color: #667eea;
					margin-bottom: 5px;
				}

				.card-meta {
					display: flex;
					justify-content: space-between;
					font-size: 12px;
					color: #999;
					margin-bottom: 8px;
				}

				.card-tags {
					display: flex;
					gap: 5px;
					flex-wrap: wrap;

					.tag {
						font-size: 11px;
						background: #f0f0f0;
						color: #f5222d;
						padding: 2px 8px;
						border-radius: 4px;
					}
				}
			}

			.card-arrow {
				padding-right: 12px;
				display: flex;
				align-items: center;
				color: #ccc;
			}
		}
	}

	/* 空状态 */
	.empty-state {
		text-align: center;
		padding: 60px 20px;

		.empty-icon {
			font-size: 48px;
			margin-bottom: 20px;
		}

		.empty-text {
			color: #999;
			font-size: 14px;
			margin-bottom: 20px;
		}
	}

	/* 上传区 */
	.upload-section {
		background: white;
		border-radius: 12px;
		padding: 20px;

		.section-title {
			font-size: 14px;
			font-weight: bold;
			color: #333;
			margin-bottom: 15px;
			margin-top: 20px;

			&:first-child {
				margin-top: 0;
			}
		}

		.action-grid {
			display: flex;
			flex-wrap: wrap;
			gap: 10px;
			margin-bottom: 20px;

			.action-item {
				flex: 0 0 calc(50% - 5px);
				padding: 15px;
				background: #f8f8f8;
				border-radius: 8px;
				text-align: center;
				border: 2px solid transparent;

				.action-icon {
					font-size: 28px;
					margin-bottom: 8px;
				}

				.action-name {
					font-size: 12px;
					color: #333;
				}

				&.selected {
					background: #e6f4ff;
					border-color: #667eea;
				}
			}
		}

		.upload-box {
			border: 2px dashed #ddd;
			border-radius: 8px;
			padding: 40px 20px;
			text-align: center;
			background: #fafafa;
			margin-bottom: 20px;

			.upload-content {
				.upload-icon {
					font-size: 40px;
					margin-bottom: 10px;
				}

				.upload-text {
					font-size: 14px;
					color: #333;
					margin-bottom: 5px;
				}

				.upload-hint {
					font-size: 12px;
					color: #999;
				}
			}

			.uploaded-content {
				.uploaded-icon {
					font-size: 32px;
					color: #52c41a;
					margin-bottom: 10px;
				}

				.uploaded-name {
					font-size: 14px;
					color: #333;
					margin-bottom: 5px;
					word-break: break-all;
				}

				.uploaded-size {
					font-size: 12px;
					color: #999;
					margin-bottom: 15px;
				}

				.change-video {
					color: #667eea;
					font-size: 12px;
					text-decoration: underline;
				}
			}
		}

		.btn-submit {
			width: 100%;
			background: #667eea;
			color: white;
			border: none;
			padding: 14px;
			border-radius: 8px;
			font-size: 16px;
			font-weight: bold;
			margin-bottom: 15px;

			&:disabled {
				background: #ccc;
			}
		}

		.tips {
			font-size: 12px;
			color: #999;
			background: #f8f8f8;
			padding: 10px;
			border-radius: 6px;
		}
	}
</style>
