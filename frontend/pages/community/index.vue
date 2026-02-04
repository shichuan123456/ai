<template>
	<view class="community-page">
		<!-- 选项卡 -->
		<view class="tabs">
			<view class="tab-item" :class="{active: activeTab === 'feed'}" @click="activeTab = 'feed'">
				<text>动态</text>
			</view>
			<view class="tab-item" :class="{active: activeTab === 'checkin'}" @click="activeTab = 'checkin'">
				<text>我的打卡</text>
			</view>
		</view>

		<!-- 动态流 -->
		<view v-if="activeTab === 'feed'" class="content">
			<view v-if="posts.length > 0" class="feed-list">
				<view v-for="post in posts" :key="post.id" class="post-card">
					<!-- 用户信息 -->
					<view class="post-header">
						<image :src="post.avatar" class="user-avatar"></image>
						<view class="user-info">
							<view class="username">{{ post.username }}</view>
							<view class="post-time">{{ post.time }}</view>
						</view>
					</view>

					<!-- 内容 -->
					<view class="post-content">{{ post.content }}</view>

					<!-- 图片 -->
					<view v-if="post.images && post.images.length > 0" class="post-images">
						<image v-for="(img, index) in post.images" :key="index" :src="img" class="post-image" mode="aspectFill"></image>
					</view>

					<!-- 标签 -->
					<view v-if="post.tags && post.tags.length > 0" class="post-tags">
						<text v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</text>
					</view>

					<!-- 互动 -->
					<view class="post-actions">
						<view class="action-item" @click="likePost(post.id)">
							<text class="action-icon" :class="{liked: post.liked}">👍</text>
							<text class="action-text">{{ post.likes }}</text>
						</view>
						<view class="action-item">
							<text class="action-icon">💬</text>
							<text class="action-text">{{ post.comments }}</text>
						</view>
						<view class="action-item">
							<text class="action-icon">🔗</text>
							<text class="action-text">分享</text>
						</view>
					</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<view class="empty-icon">👥</view>
				<view class="empty-text">暂无动态</view>
			</view>
		</view>

		<!-- 我的打卡 -->
		<view v-if="activeTab === 'checkin'" class="content">
			<view class="checkin-header">
				<view class="streak-card">
					<view class="streak-number">{{ streakDays }}</view>
					<view class="streak-label">连续打卡天数</view>
				</view>
			</view>

			<view v-if="checkins.length > 0" class="checkin-list">
				<view v-for="checkin in checkins" :key="checkin.id" class="checkin-card">
					<view class="checkin-date">{{ checkin.date }}</view>
					<view class="checkin-content">
						<image v-if="checkin.image" :src="checkin.image" class="checkin-image"></image>
						<view class="checkin-detail">
							<view class="checkin-title">{{ checkin.title }}</view>
							<view class="checkin-notes">{{ checkin.notes }}</view>
						</view>
					</view>
					<view class="checkin-meta">
						<view class="meta-item">⏱️ {{ checkin.duration }}分钟</view>
						<view class="meta-item">🔥 {{ checkin.calories }}卡路里</view>
					</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<view class="empty-icon">✅</view>
				<view class="empty-text">还没有打卡记录</view>
				<button class="btn-primary" @click="createCheckin">去打卡</button>
			</view>
		</view>

		<!-- 发布按钮 -->
		<view class="fab-button" @click="createPost">
			<text>+</text>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'Community',
		data() {
			return {
				activeTab: 'feed',
				streakDays: 7,
				posts: [
					{
						id: '1',
						username: '李四',
						avatar: 'https://via.placeholder.com/40',
						time: '2小时前',
						content: '今天练习了两小时杀球，感觉力量提升很明显！教练说我的动作更标准了💪',
						images: ['https://via.placeholder.com/300x200'],
						tags: ['杀球', '训练日记'],
						likes: 23,
						comments: 5,
						liked: false
					},
					{
						id: '2',
						username: '王五',
						avatar: 'https://via.placeholder.com/40',
						time: '5小时前',
						content: '分享一个步伐训练的好方法，米字步练习要点...',
						images: [],
						tags: ['步伐训练', '技巧分享'],
						likes: 45,
						comments: 12,
						liked: true
					},
					{
						id: '3',
						username: '赵六',
						avatar: 'https://via.placeholder.com/40',
						time: '昨天',
						content: '周末约战，奥体中心8号场，还差2人，有兴趣的私信我🏸',
						images: [],
						tags: ['约球'],
						likes: 18,
						comments: 8,
						liked: false
					}
				],
				checkins: [
					{
						id: '1',
						date: '2024-01-15',
						title: '力量训练',
						notes: '完成了今天的训练计划，感觉不错！',
						image: 'https://via.placeholder.com/100',
						duration: 60,
						calories: 320
					},
					{
						id: '2',
						date: '2024-01-14',
						title: '步伐练习',
						notes: '练习米字步，移动速度有进步',
						image: 'https://via.placeholder.com/100',
						duration: 45,
						calories: 250
					}
				]
			}
		},
		methods: {
			likePost(postId) {
				const post = this.posts.find(p => p.id === postId)
				if (post) {
					post.liked = !post.liked
					post.likes += post.liked ? 1 : -1
				}
			},
			createPost() {
				uni.showToast({
					title: '发布功能开发中',
					icon: 'none'
				})
			},
			createCheckin() {
				uni.showToast({
					title: '打卡功能开发中',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.community-page {
		background: #f8f8f8;
		min-height: 100vh;
		padding-bottom: 70px;
	}

	/* 选项卡 */
	.tabs {
		display: flex;
		background: white;
		border-bottom: 1px solid #eee;
		position: sticky;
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
		padding: 12px;
	}

	/* 动态卡片 */
	.feed-list {
		.post-card {
			background: white;
			border-radius: 12px;
			padding: 15px;
			margin-bottom: 12px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

			.post-header {
				display: flex;
				align-items: center;
				margin-bottom: 12px;

				.user-avatar {
					width: 40px;
					height: 40px;
					border-radius: 50%;
					margin-right: 10px;
				}

				.user-info {
					flex: 1;

					.username {
						font-size: 14px;
						font-weight: bold;
						color: #333;
						margin-bottom: 3px;
					}

					.post-time {
						font-size: 11px;
						color: #999;
					}
				}
			}

			.post-content {
				font-size: 14px;
				color: #333;
				line-height: 1.6;
				margin-bottom: 12px;
			}

			.post-images {
				display: flex;
				flex-wrap: wrap;
				gap: 8px;
				margin-bottom: 12px;

				.post-image {
					width: 100%;
					height: 200px;
					border-radius: 8px;
				}
			}

			.post-tags {
				margin-bottom: 12px;

				.tag {
					display: inline-block;
					color: #667eea;
					font-size: 12px;
					margin-right: 8px;
				}
			}

			.post-actions {
				display: flex;
				border-top: 1px solid #f0f0f0;
				padding-top: 12px;
				gap: 20px;

				.action-item {
					display: flex;
					align-items: center;
					font-size: 13px;
					color: #999;

					.action-icon {
						margin-right: 5px;
						font-size: 16px;

						&.liked {
							color: #f5222d;
						}
					}
				}
			}
		}
	}

	/* 打卡页面 */
	.checkin-header {
		margin-bottom: 15px;

		.streak-card {
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			border-radius: 12px;
			padding: 20px;
			text-align: center;
			color: white;

			.streak-number {
				font-size: 36px;
				font-weight: bold;
				margin-bottom: 5px;
			}

			.streak-label {
				font-size: 13px;
				opacity: 0.9;
			}
		}
	}

	.checkin-list {
		.checkin-card {
			background: white;
			border-radius: 12px;
			padding: 15px;
			margin-bottom: 12px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

			.checkin-date {
				font-size: 12px;
				color: #999;
				margin-bottom: 10px;
			}

			.checkin-content {
				display: flex;
				margin-bottom: 10px;

				.checkin-image {
					width: 100px;
					height: 100px;
					border-radius: 8px;
					margin-right: 12px;
				}

				.checkin-detail {
					flex: 1;

					.checkin-title {
						font-size: 14px;
						font-weight: bold;
						color: #333;
						margin-bottom: 5px;
					}

					.checkin-notes {
						font-size: 13px;
						color: #666;
						line-height: 1.5;
					}
				}
			}

			.checkin-meta {
				display: flex;
				gap: 20px;
				font-size: 12px;
				color: #999;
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

		.btn-primary {
			background: #667eea;
			color: white;
			border: none;
			padding: 10px 20px;
			border-radius: 20px;
			font-size: 14px;
		}
	}

	/* 悬浮按钮 */
	.fab-button {
		position: fixed;
		right: 20px;
		bottom: 80px;
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: #667eea;
		color: white;
		font-size: 28px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
		z-index: 999;
	}
</style>
