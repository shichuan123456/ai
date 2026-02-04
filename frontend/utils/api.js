/**
 * API服务 - 模拟后端接口
 * 在实际开发中，这些函数会调用真实的后端API
 */

class ApiService {
    // 基础URL
    baseURL = 'https://api.yuqiu.com/v1'

    /**
     * 通用请求方法
     */
    async request(url, options = {}) {
        const {method = 'GET', data = null, timeout = 10000} = options

        const config = {
            url: this.baseURL + url,
            method,
            timeout,
            header: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${uni.getStorageSync('token') || ''}`
            }
        }

        if (data) {
            config.data = data
        }

        return new Promise((resolve, reject) => {
            uni.request({
                ...config,
                success: (res) => {
                    if (res.statusCode === 200 || res.statusCode === 201) {
                        resolve(res.data)
                    } else {
                        reject(res.data)
                    }
                },
                fail: (err) => {
                    reject(err)
                }
            })
        })
    }

    // ========== 用户相关接口 ==========

    /**
     * 登录
     */
    async login(username, password) {
        return this.request('/users/login', {
            method: 'POST',
            data: {username, password}
        })
    }

    /**
     * 获取用户信息
     */
    async getUserInfo() {
        return this.request('/users/profile')
    }

    /**
     * 更新用户信息
     */
    async updateUserInfo(userInfo) {
        return this.request('/users/profile', {
            method: 'PUT',
            data: userInfo
        })
    }

    // ========== 视频分析接口 ==========

    /**
     * 上传视频
     */
    async uploadVideo(filePath) {
        return new Promise((resolve, reject) => {
            uni.uploadFile({
                url: this.baseURL + '/videos/upload',
                filePath,
                name: 'video',
                header: {
                    'Authorization': `Bearer ${uni.getStorageSync('token') || ''}`
                },
                success: (res) => {
                    resolve(JSON.parse(res.data))
                },
                fail: (err) => {
                    reject(err)
                }
            })
        })
    }

    /**
     * 获取视频列表
     */
    async getVideoList() {
        return this.request('/videos')
    }

    /**
     * 获取视频详情
     */
    async getVideoDetail(videoId) {
        return this.request(`/videos/${videoId}`)
    }

    /**
     * 获取视频分析报告
     */
    async getAnalysisReport(videoId) {
        return this.request(`/analysis/${videoId}`)
    }

    // ========== 训练计划接口 ==========

    /**
     * 获取训练计划列表
     */
    async getTrainingPlans() {
        return this.request('/training/plans')
    }

    /**
     * 生成训练计划
     */
    async generateTrainingPlan(params) {
        return this.request('/training/plans', {
            method: 'POST',
            data: params
        })
    }

    /**
     * 获取训练计划详情
     */
    async getTrainingPlanDetail(planId) {
        return this.request(`/training/plans/${planId}`)
    }

    /**
     * 更新训练进度
     */
    async updateTrainingProgress(planId, progress) {
        return this.request(`/training/plans/${planId}`, {
            method: 'PUT',
            data: {progress}
        })
    }

    // ========== 社区接口 ==========

    /**
     * 获取动态列表
     */
    async getPostList() {
        return this.request('/posts')
    }

    /**
     * 发布动态
     */
    async createPost(postData) {
        return this.request('/posts', {
            method: 'POST',
            data: postData
        })
    }

    /**
     * 获取评论
     */
    async getPostComments(postId) {
        return this.request(`/posts/${postId}/comments`)
    }

    /**
     * 点赞
     */
    async likePost(postId) {
        return this.request(`/posts/${postId}/like`, {
            method: 'POST'
        })
    }

    // ========== 场馆接口 ==========

    /**
     * 获取场馆列表
     */
    async getVenueList(params = {}) {
        let url = '/venues'
        if (Object.keys(params).length > 0) {
            const queryString = new URLSearchParams(params).toString()
            url += `?${queryString}`
        }
        return this.request(url)
    }

    /**
     * 获取场馆详情
     */
    async getVenueDetail(venueId) {
        return this.request(`/venues/${venueId}`)
    }

    /**
     * 获取场馆可用时段
     */
    async getVenueAvailability(venueId, date) {
        return this.request(`/venues/${venueId}/availability?date=${date}`)
    }

    /**
     * 创建预订
     */
    async createBooking(bookingData) {
        return this.request('/bookings', {
            method: 'POST',
            data: bookingData
        })
    }

    /**
     * 获取我的预订
     */
    async getMyBookings() {
        return this.request('/bookings')
    }

    // ========== 赛事接口 ==========

    /**
     * 获取赛事列表
     */
    async getEventList() {
        return this.request('/events')
    }

    /**
     * 获取赛事详情
     */
    async getEventDetail(eventId) {
        return this.request(`/events/${eventId}`)
    }

    /**
     * 报名赛事
     */
    async registerEvent(eventId, registrationData) {
        return this.request(`/events/${eventId}/registration`, {
            method: 'POST',
            data: registrationData
        })
    }
}

export default new ApiService()
