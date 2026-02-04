import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        // 用户信息
        user: {
            id: '1',
            username: '张三',
            avatar: 'https://via.placeholder.com/100',
            level: 'intermediate',
            experience: 3250
        },
        // 用户能力数据
        abilities: {
            power: 75,
            speed: 68,
            technique: 82,
            endurance: 70,
            tactics: 65
        },
        // 视频分析记录
        videoAnalysis: [],
        // 训练计划
        trainingPlans: [],
        // 社区打卡
        checkins: [],
        // 场馆列表
        venues: [],
        // 是否登录
        isLogin: true
    },
    mutations: {
        // 设置用户信息
        setUser(state, user) {
            state.user = user
        },
        // 设置能力数据
        setAbilities(state, abilities) {
            state.abilities = abilities
        },
        // 添加视频分析
        addVideoAnalysis(state, analysis) {
            state.videoAnalysis.unshift(analysis)
        },
        // 设置训练计划
        setTrainingPlans(state, plans) {
            state.trainingPlans = plans
        },
        // 添加打卡
        addCheckin(state, checkin) {
            state.checkins.unshift(checkin)
        },
        // 设置场馆列表
        setVenues(state, venues) {
            state.venues = venues
        },
        // 设置登录状态
        setLogin(state, isLogin) {
            state.isLogin = isLogin
        }
    },
    actions: {
        // 获取用户信息
        async fetchUser({commit}) {
            // Mock数据
            const user = {
                id: '1',
                username: '张三',
                avatar: 'https://via.placeholder.com/100',
                level: 'intermediate',
                experience: 3250
            }
            commit('setUser', user)
            return user
        },
        // 获取能力数据
        async fetchAbilities({commit}) {
            const abilities = {
                power: 75,
                speed: 68,
                technique: 82,
                endurance: 70,
                tactics: 65
            }
            commit('setAbilities', abilities)
            return abilities
        },
        // 获取训练计划
        async fetchTrainingPlans({commit}) {
            const plans = [
                {
                    id: '1',
                    title: '初级杀球强化',
                    level: 'beginner',
                    goal: '提升杀球力量',
                    duration: 28,
                    weeklySession: 3,
                    progress: 65,
                    status: 'active'
                },
                {
                    id: '2',
                    title: '步伐移动训练',
                    level: 'intermediate',
                    goal: '改善脚下步伐',
                    duration: 21,
                    weeklySession: 4,
                    progress: 30,
                    status: 'pending'
                }
            ]
            commit('setTrainingPlans', plans)
            return plans
        },
        // 获取场馆列表
        async fetchVenues({commit}) {
            const venues = [
                {
                    id: '1',
                    name: '奥体中心羽毛球馆',
                    address: '朝阳区体育馆路1号',
                    distance: 1.2,
                    courts: 8,
                    pricePerHour: 80,
                    rating: 4.8,
                    reviews: 156,
                    image: 'https://via.placeholder.com/200'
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
                    image: 'https://via.placeholder.com/200'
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
                    image: 'https://via.placeholder.com/200'
                }
            ]
            commit('setVenues', venues)
            return venues
        }
    }
})
