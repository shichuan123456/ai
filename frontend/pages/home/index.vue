<template>
	<view class="home-page">
		<!-- 顶部用户信息卡片 -->
		<view class="header-card">
			<view class="user-info">
				<image :src="user.avatar" class="avatar"></image>
				<view class="user-details">
					<view class="username">{{ user.username }}</view>
					<view class="level">{{ getLevelText(user.level) }}</view>
				</view>
			</view>
			<view class="experience">
				<view class="exp-value">{{ user.experience }}</view>
				<view class="exp-label">经验值</view>
			</view>
		</view>

		<!-- 能力雷达图 -->
		<view class="ability-section">
			<view class="section-title">能力评估</view>
			<view class="radar-container">
				<view class="radar-chart">
					<!-- 简化的能力展示 -->
					<view class="ability-items">
						<view class="ability-item" v-for="(item, index) in abilityItems" :key="index">
							<view class="ability-name">{{ item.name }}</view>
							<view class="ability-bar">
								<view class="ability-fill" :style="{width: item.value + '%'}"></view>
							</view>
							<view class="ability-value">{{ item.value }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 快速入口 -->
		<view class="quick-access">
			<view class="section-title">快速开始</view>
			<view class="access-grid">
				<view class="access-item" @click="goToPage('video')">
					<view class="access-icon">📹</view>
					<view class="access-text">
						<view class="access-title">视频分析</view>
						<view class="access-desc">AI纠正动作</view>
					</view>
				</view>
				<view class="access-item" @click="goToPage('venue')">
					<view class="access-icon">🏐</view>
					<view class="access-text">
						<view class="access-title">场地预订</view>
						<view class="access-desc">找场地约球</view>
					</view>
				</view>
				<view class="access-item" @click="goToPage('training')">
					<view class="access-icon">💪</view>
					<view class="access-text">
						<view class="access-title">训练计划</view>
						<view class="access-desc">科学训练</view>
					</view>
				</view>
				<view class="access-item" @click="goToPage('community')">
					<view class="access-icon">👥</view>
					<view class="access-text">
						<view class="access-title">训练社区</view>
						<view class="access-desc">分享打卡</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 最近分析 -->
		<view class="recent-section">
			<view class="section-title">最近分析</view>
			<view v-if="recentAnalysis.length > 0" class="recent-list">
				<view v-for="item in recentAnalysis" :key="item.id" class="recent-item" @click="goToAnalysis(item.id)">
					<image :src="item.thumbnail" class="thumbnail"></image>
					<view class="recent-info">
						<view class="recent-title">{{ item.title }}</view>
						<view class="recent-score">评分: {{ item.score }}/100</view>
						<view class="recent-time">{{ item.time }}</view>
					</view>
					<view class="arrow">›</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<view class="empty-text">还没有分析记录，上传视频试试吧</view>
				<button class="btn-primary" @click="goToPage('video')">去上传</button>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapActions } from 'vuex'

	export default {
		name: 'Home',
		data() {
			return {
				recentAnalysis: [
					{
						id: '1',
						title: '杀球动作分析',
						thumbnail: 'https://via.placeholder.com/80',
						score: 85,
						time: '2小时前'
					},
					{
						id: '2',
						title: '高远球技术分析',
						thumbnail: 'https://via.placeholder.com/80',
						score: 78,
						time: '昨天'
					}
				],
				abilityItems: []
			}
		},
		computed: {
			...mapState({
				user: state => state.user,
				abilities: state => state.abilities
			})
		},
		methods: {
			...mapActions(['fetchUser', 'fetchAbilities']),
			goToPage(page) {
				uni.navigateTo({
					url: `/pages/${page}/index`
				})
			},
			goToAnalysis(id) {
				uni.navigateTo({
					url: `/pages/video/analysis?id=${id}`
				})
			},
			getLevelText(level) {
				const levels = {
					'beginner': '初级',
					'intermediate': '中级',
					'advanced': '高级',
					'professional': '专业'
				}
				return levels[level] || '未定级'
			},
			initAbilityItems() {
				this.abilityItems = [
					{ name: '力量', value: this.abilities.power },
					{ name: '速度', value: this.abilities.speed },
					{ name: '技巧', value: this.abilities.technique },
					{ name: '耐力', value: this.abilities.endurance },
					{ name: '战术', value: this.abilities.tactics }
				]
			}
		},
		onLoad() {
			this.fetchUser()
			this.fetchAbilities()
		},
		watch: {
			abilities: {
				handler() {
					this.initAbilityItems()
				},
				deep: true
			}
		}
	}
</script>

<style lang="scss" scoped>
	.home-page {
		padding: 0;
		background: #f8f8f8;
		min-height: 100vh;
	}

	/* 头部用户卡片 */
	.header-card {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 20px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		color: white;

		.user-info {
			display: flex;
			align-items: center;
			flex: 1;

			.avatar {
				width: 60px;
				height: 60px;
				border-radius: 50%;
				margin-right: 15px;
			}

			.user-details {
				.username {
					font-size: 18px;
					font-weight: bold;
					margin-bottom: 5px;
				}

				.level {
					font-size: 12px;
					opacity: 0.8;
				}
			}
		}

		.experience {
			text-align: center;

			.exp-value {
				font-size: 24px;
				font-weight: bold;
			}

			.exp-label {
				font-size: 12px;
				opacity: 0.8;
				margin-top: 5px;
			}
		}
	}

	/* 能力评估 */
	.ability-section {
		padding: 20px;

		.section-title {
			font-size: 16px;
			font-weight: bold;
			margin-bottom: 15px;
			color: #333;
		}

		.ability-items {
			.ability-item {
				display: flex;
				align-items: center;
				margin-bottom: 15px;

				.ability-name {
					width: 50px;
					font-size: 13px;
					color: #666;
				}

				.ability-bar {
					flex: 1;
					height: 8px;
					background: #eee;
					border-radius: 4px;
					margin: 0 10px;
					overflow: hidden;

					.ability-fill {
						height: 100%;
						background: linear-gradient(90deg, #667eea, #764ba2);
						border-radius: 4px;
					}
				}

				.ability-value {
					width: 30px;
					text-align: right;
					font-size: 13px;
					font-weight: bold;
					color: #667eea;
				}
			}
		}
	}

	/* 快速入口 */
	.quick-access {
		padding: 20px;

		.section-title {
			font-size: 16px;
			font-weight: bold;
			margin-bottom: 15px;
			color: #333;
		}

		.access-grid {
			display: flex;
			flex-wrap: wrap;
			gap: 12px;

			.access-item {
				flex: 0 0 calc(50% - 6px);
				background: white;
				border-radius: 12px;
				padding: 15px;
				display: flex;
				flex-direction: column;
				align-items: center;
				box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

				.access-icon {
					font-size: 32px;
					margin-bottom: 10px;
				}

				.access-text {
					text-align: center;

					.access-title {
						font-size: 14px;
						font-weight: bold;
						color: #333;
						margin-bottom: 5px;
					}

					.access-desc {
						font-size: 12px;
						color: #999;
					}
				}

				&:active {
					opacity: 0.9;
					transform: scale(0.98);
				}
			}
		}
	}

	/* 最近分析 */
	.recent-section {
		padding: 20px;

		.section-title {
			font-size: 16px;
			font-weight: bold;
			margin-bottom: 15px;
			color: #333;
		}

		.recent-list {
			.recent-item {
				background: white;
				border-radius: 12px;
				padding: 12px;
				display: flex;
				align-items: center;
				margin-bottom: 12px;
				box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

				.thumbnail {
					width: 80px;
					height: 80px;
					border-radius: 8px;
					margin-right: 12px;
				}

				.recent-info {
					flex: 1;

					.recent-title {
						font-size: 14px;
						font-weight: bold;
						color: #333;
						margin-bottom: 5px;
					}

					.recent-score {
						font-size: 12px;
						color: #667eea;
						margin-bottom: 3px;
					}

					.recent-time {
						font-size: 11px;
						color: #999;
					}
				}

				.arrow {
					color: #ccc;
					font-size: 20px;
				}
			}
		}

		.empty-state {
			text-align: center;
			padding: 40px 20px;

			.empty-text {
				color: #999;
				font-size: 14px;
				margin-bottom: 20px;
			}

			.btn-primary {
				background: #667eea;
				color: white;
				border: none;
				padding: 10px 20px;
				border-radius: 20px;
				font-size: 14px;
			}
		}
	}
</style>
