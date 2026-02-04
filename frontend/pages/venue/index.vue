<template>
	<view class="venue-page">
		<!-- 搜索和筛选 -->
		<view class="search-bar">
			<view class="search-input" @click="showSearch = true">
				<text class="search-icon">🔍</text>
				<input type="text" placeholder="搜索场馆" disabled>
			</view>
		</view>

		<!-- 筛选条件 -->
		<view class="filter-bar">
			<view class="filter-item" @click="showFilterPrice = true">
				<text>价格</text>
				<text class="arrow">{{showFilterPrice ? '▲' : '▼'}}</text>
			</view>
			<view class="filter-item" @click="showFilterDistance = true">
				<text>距离</text>
				<text class="arrow">{{showFilterDistance ? '▲' : '▼'}}</text>
			</view>
			<view class="filter-item" @click="sortByRating">
				<text>评分</text>
				<text class="arrow">{{sortType === 'rating' ? '▲' : '▼'}}</text>
			</view>
		</view>

		<!-- 场馆列表 -->
		<view class="venue-list">
			<view v-if="filteredVenues.length > 0" v-for="venue in filteredVenues" :key="venue.id" class="venue-card" @click="viewVenue(venue.id)">
				<image :src="venue.image" class="venue-image"></image>
				<view class="venue-info">
					<view class="venue-header">
						<view class="venue-name">{{ venue.name }}</view>
						<view class="venue-rating">
							<text class="star">⭐</text>
							<text>{{ venue.rating }}</text>
							<text class="reviews">({{ venue.reviews }})</text>
						</view>
					</view>
					<view class="venue-address">📍 {{ venue.address }}</view>
					<view class="venue-footer">
						<view class="venue-distance">距离 {{ venue.distance }}km</view>
						<view class="venue-price">¥{{ venue.pricePerHour }}/小时</view>
					</view>
				</view>
				<view class="book-btn">预订</view>
			</view>
			<view v-else class="empty-state">
				<view class="empty-icon">🏐</view>
				<view class="empty-text">暂无符合条件的场馆</view>
			</view>
		</view>

		<!-- 快速约球 -->
		<view class="quick-match">
			<view class="quick-title">快速约球</view>
			<view class="match-cards">
				<view class="match-card" @click="quickMatch">
					<view class="match-icon">👥</view>
					<view class="match-title">发布约球</view>
					<view class="match-desc">找人一起打球</view>
				</view>
				<view class="match-card" @click="browseMatches">
					<view class="match-icon">🔍</view>
					<view class="match-title">浏览约球</view>
					<view class="match-desc">加入别人的队伍</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapActions } from 'vuex'

	export default {
		name: 'Venue',
		data() {
			return {
				showSearch: false,
				showFilterPrice: false,
				showFilterDistance: false,
				sortType: 'default',
				filteredVenues: [],
				venues: [
					{
						id: '1',
						name: '奥体中心羽毛球馆',
						address: '朝阳区体育馆路1号',
						distance: 1.2,
						courts: 8,
						pricePerHour: 80,
						rating: 4.8,
						reviews: 156,
						image: 'https://via.placeholder.com/300x200'
					},
					{
						id: '2',
						name: '羽毛球俱乐部',
						address: '朝阳区建国路88号',
						distance: 2.5,
						courts: 6,
						pricePerHour: 60,
						rating: 4.5,
						reviews: 98,
						image: 'https://via.placeholder.com/300x200'
					},
					{
						id: '3',
						name: '体育馆羽毛球部',
						address: '朝阳区体育馆南路10号',
						distance: 3.8,
						courts: 12,
						pricePerHour: 70,
						rating: 4.6,
						reviews: 203,
						image: 'https://via.placeholder.com/300x200'
					},
					{
						id: '4',
						name: '朝阳羽毛球中心',
						address: '朝阳区光华路88号',
						distance: 4.2,
						courts: 10,
						pricePerHour: 90,
						rating: 4.9,
						reviews: 312,
						image: 'https://via.placeholder.com/300x200'
					},
					{
						id: '5',
						name: '国家队训练基地',
						address: '朝阳区科学院南路1号',
						distance: 5.1,
						courts: 15,
						pricePerHour: 120,
						rating: 4.7,
						reviews: 256,
						image: 'https://via.placeholder.com/300x200'
					}
				]
			}
		},
		computed: {
			...mapState(['venue'])
		},
		methods: {
			...mapActions(['fetchVenues']),
			viewVenue(id) {
				uni.navigateTo({
					url: `/pages/venue/detail?id=${id}`
				})
			},
			sortByRating() {
				this.sortType = this.sortType === 'rating' ? 'default' : 'rating'
				this.updateFilteredVenues()
			},
			updateFilteredVenues() {
				let list = [...this.venues]

				if (this.sortType === 'rating') {
					list.sort((a, b) => b.rating - a.rating)
				}

				this.filteredVenues = list
			},
			quickMatch() {
				uni.showToast({
					title: '发布约球功能开发中',
					icon: 'none'
				})
			},
			browseMatches() {
				uni.showToast({
					title: '浏览约球功能开发中',
					icon: 'none'
				})
			}
		},
		onLoad() {
			this.updateFilteredVenues()
		}
	}
</script>

<style lang="scss" scoped>
	.venue-page {
		background: #f8f8f8;
		min-height: 100vh;
	}

	/* 搜索栏 */
	.search-bar {
		background: white;
		padding: 12px 15px;
		border-bottom: 1px solid #eee;

		.search-input {
			display: flex;
			align-items: center;
			background: #f5f5f5;
			border-radius: 20px;
			padding: 10px 15px;

			.search-icon {
				font-size: 16px;
				margin-right: 8px;
			}

			input {
				flex: 1;
				border: none;
				background: transparent;
				font-size: 14px;
			}
		}
	}

	/* 筛选栏 */
	.filter-bar {
		background: white;
		display: flex;
		border-bottom: 1px solid #eee;

		.filter-item {
			flex: 1;
			padding: 12px;
			text-align: center;
			font-size: 13px;
			border-right: 1px solid #eee;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;

			.arrow {
				font-size: 10px;
				margin-left: 5px;
			}
		}
	}

	/* 场馆列表 */
	.venue-list {
		padding: 15px;

		.venue-card {
			background: white;
			border-radius: 12px;
			margin-bottom: 12px;
			overflow: hidden;
			display: flex;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
			position: relative;

			.venue-image {
				width: 100px;
				height: 100px;
				object-fit: cover;
			}

			.venue-info {
				flex: 1;
				padding: 12px;
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.venue-header {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 5px;

					.venue-name {
						font-size: 14px;
						font-weight: bold;
						color: #333;
					}

					.venue-rating {
						font-size: 12px;
						color: #f59e0b;

						.star {
							margin-right: 3px;
						}

						.reviews {
							color: #999;
							margin-left: 3px;
						}
					}
				}

				.venue-address {
					font-size: 12px;
					color: #666;
					margin-bottom: 8px;
				}

				.venue-footer {
					display: flex;
					justify-content: space-between;
					font-size: 12px;

					.venue-distance {
						color: #999;
					}

					.venue-price {
						color: #667eea;
						font-weight: bold;
					}
				}
			}

			.book-btn {
				position: absolute;
				right: 12px;
				bottom: 12px;
				background: #667eea;
				color: white;
				padding: 6px 12px;
				border-radius: 4px;
				font-size: 12px;
				font-weight: bold;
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
		}
	}

	/* 快速约球 */
	.quick-match {
		padding: 20px 15px;
		background: white;
		margin: 15px;
		border-radius: 12px;

		.quick-title {
			font-size: 14px;
			font-weight: bold;
			color: #333;
			margin-bottom: 15px;
		}

		.match-cards {
			display: flex;
			gap: 12px;

			.match-card {
				flex: 1;
				background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
				border-radius: 8px;
				padding: 20px;
				text-align: center;
				color: white;

				.match-icon {
					font-size: 32px;
					margin-bottom: 10px;
				}

				.match-title {
					font-size: 13px;
					font-weight: bold;
					margin-bottom: 5px;
				}

				.match-desc {
					font-size: 11px;
					opacity: 0.8;
				}
			}
		}
	}
</style>
