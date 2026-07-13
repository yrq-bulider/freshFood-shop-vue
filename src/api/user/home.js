import request from '../request'

// 首页分类（接口文档 §2.2，banner/推荐/热搜词前端硬编码）
export const getCategories = () => request.get('/home/categories')