<template>
	<view class="user-page">
		<!-- 用户信息区 -->
		<view class="user-header">
			<image :src="user.avatar" class="user-avatar"></image>
			<view class="user-info">
				<view class="username">{{ user.username }}</view>
				<view class="level-badge">{{ getLevelText(user.level) }}</view>
			</view>
			<view class="edit-btn" @click="editProfile">编辑</view>
		</view>

		<!-- 数据统计 -->
		<view class="stats-section">
			<view class="stat-card">
				<view class="stat-value">{{ totalAnalysis }}</view>
				<view class="stat-label">分析次数</view>
			</view>
			<view class="stat-card">
				<view class="stat-value">{{ trainingHours }}</view>
				<view class="stat-label">训练小时</view>
			</view>
			<view class="stat-card">
				<view class="stat-value">{{ checkinsCount }}</view>
				<view class="stat-label">打卡天数</view>
			</view>
		</view>

		<!-- 能力评估 -->
		<view class="ability-card">
			<view class="card-title">能力评估</view>
			<view class="ability-stats">
				<view v-for="(value, key) in abilities" :key="key" class="ability-row">
					<view class="ability-name">{{ getAbilityLabel(key) }}</view>
					<view class="ability-bar">
						<view class="ability-fill" :style="{width: value + '%'}"></view>
					</view>
					<view class="ability-value">{{ value }}</view>
				</view>
			</view>
		</view>

		<!-- 功能菜单 -->
		<view class="menu-section">
			<view class="menu-title">我的内容</view>
			<view class="menu-item" @click="goToSection('videos')">
				<text class="menu-icon">📹</text>
				<text class="menu-text">我的视频</text>
				<text class="menu-arrow">›</text>
			</view>
			<view class="menu-item" @click="goToSection('training')">
				<text class="menu-icon">💪</text>
				<text class="menu-text">我的训练计划</text>
				<text class="menu-arrow">›</text>
			</view>
			<view class="menu-item" @click="goToSection('bookings')">
				<text class="menu-icon">🏐</text>
				<text class="menu-text">我的预订</text>
				<text class="menu-arrow">›</text>
			</view>
		</view>

		<view class="menu-section">
			<view class="menu-title">设置</view>
			<view class="menu-item" @click="goToSettings('equipment')">
				<text class="menu-icon">🎾</text>
				<text class="menu-text">装备管理</text>
				<text class="menu-arrow">›</text>
			</view>
			<view class="menu-item" @click="goToSettings('subscription')">
				<text class="menu-icon">💳</text>
				<text class="menu-text">订阅管理</text>
				<text class="menu-arrow">›</text>
			</view>
			<view class="menu-item" @click="goToSettings('notification')">
				<text class="menu-icon">🔔</text>
				<text class="menu-text">消息通知</text>
				<text class="menu-arrow">›</text>
			</view>
			<view class="menu-item" @click="goToSettings('about')">
				<text class="menu-icon">ℹ️</text>
				<text class="menu-text">关于我们</text>
				<text class="menu-arrow">›</text>
			</view>
		</view>

		<!-- 退出按钮 -->
		<view class="logout-section">
			<button class="btn-logout" @click="logout">退出登录</button>
		</view>
	</view>
</template>

<script>
	import { mapState, mapMutations } from 'vuex'

	export default {
		name: 'User',
		data() {
			return {
				totalAnalysis: 12,
				trainingHours: 48,
				checkinsCount: 23
			}
		},
		computed: {
			...mapState({
				user: state => state.user,
				abilities: state => state.abilities
			})
		},
		methods: {
			getLevelText(level) {
				const levels = {
					'beginner': '初级',
					'intermediate': '中级',
					'advanced': '高级',
					'professional': '专业'
				}
				return levels[level] || '未定级'
			},
			getAbilityLabel(key) {
				const labels = {
					'power': '力量',
					'speed': '速度',
					'technique': '技巧',
					'endurance': '耐力',
					'tactics': '战术'
				}
				return labels[key] || ''
			},
			editProfile() {
				uni.showToast({
					title: '编辑功能开发中',
					icon: 'none'
				})
			},
			goToSection(section) {
				uni.showToast({
					title: `${section}功能开发中`,
					icon: 'none'
				})
			},
			goToSettings(setting) {
				uni.showToast({
					title: `${setting}设置开发中`,
					icon: 'none'
				})
			},
			logout() {
				uni.showModal({
					title: '提示',
					content: '确定要退出登录吗?',
					success: (res) => {
						if (res.confirm) {
							uni.showToast({
								title: '已退出登录',
								icon: 'success'
							})
							// 清除登录状态并返回首页
							setTimeout(() => {
								uni.navigateTo({
									url: '/pages/home/index'
								})
							}, 500)
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.user-page {
		background: #f8f8f8;
		min-height: 100vh;
		padding-bottom: 20px;
	}

	/* 用户信息区 */
	.user-header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 20px;
		display: flex;
		align-items: center;
		gap: 15px;

		.user-avatar {
			width: 70px;
			height: 70px;
			border-radius: 50%;
			border: 3px solid rgba(255, 255, 255, 0.3);
		}

		.user-info {
			flex: 1;

			.username {
				font-size: 18px;
				font-weight: bold;
				margin-bottom: 5px;
			}

			.level-badge {
				display: inline-block;
				background: rgba(255, 255, 255, 0.3);
				padding: 4px 10px;
				border-radius: 12px;
				font-size: 12px;
			}
		}

		.edit-btn {
			background: rgba(255, 255, 255, 0.3);
			padding: 8px 16px;
			border-radius: 6px;
			font-size: 12px;
		}
	}

	/* 数据统计 */
	.stats-section {
		display: flex;
		gap: 12px;
		padding: 15px;

		.stat-card {
			flex: 1;
			background: white;
			border-radius: 12px;
			padding: 20px;
			text-align: center;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

			.stat-value {
				font-size: 24px;
				font-weight: bold;
				color: #667eea;
				margin-bottom: 8px;
			}

			.stat-label {
				font-size: 12px;
				color: #999;
			}
		}
	}

	/* 能力卡片 */
	.ability-card {
		background: white;
		margin: 12px;
		border-radius: 12px;
		padding: 16px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

		.card-title {
			font-size: 14px;
			font-weight: bold;
			color: #333;
			margin-bottom: 16px;
		}

		.ability-stats {
			.ability-row {
				display: flex;
				align-items: center;
				margin-bottom: 14px;

				&:last-child {
					margin-bottom: 0;
				}

				.ability-name {
					width: 50px;
					font-size: 12px;
					color: #666;
				}

				.ability-bar {
					flex: 1;
					height: 6px;
					background: #eee;
					border-radius: 3px;
					margin: 0 10px;
					overflow: hidden;

					.ability-fill {
						height: 100%;
						background: linear-gradient(90deg, #667eea, #764ba2);
						border-radius: 3px;
					}
				}

				.ability-value {
					width: 30px;
					text-align: right;
					font-size: 12px;
					font-weight: bold;
					color: #667eea;
				}
			}
		}
	}

	/* 菜单 */
	.menu-section {
		background: white;
		margin: 12px;
		border-radius: 12px;
		overflow: hidden;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

		.menu-title {
			font-size: 12px;
			color: #999;
			padding: 12px 16px;
			border-bottom: 1px solid #f0f0f0;
		}

		.menu-item {
			display: flex;
			align-items: center;
			padding: 14px 16px;
			border-bottom: 1px solid #f0f0f0;

			&:last-child {
				border-bottom: none;
			}

			.menu-icon {
				font-size: 20px;
				margin-right: 12px;
			}

			.menu-text {
				flex: 1;
				font-size: 14px;
				color: #333;
			}

			.menu-arrow {
				color: #ccc;
				font-size: 20px;
			}
		}
	}

	/* 退出按钮 */
	.logout-section {
		padding: 30px 15px;

		.btn-logout {
			width: 100%;
			background: #f5222d;
			color: white;
			border: none;
			padding: 14px;
			border-radius: 8px;
			font-size: 16px;
			font-weight: bold;
		}
	}
</style>
