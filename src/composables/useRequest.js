import { ref } from 'vue'
import { ElMessage } from 'element-plus'

/**
 * 通用请求 hook：loading + error 状态 + run 调用
 * @param {(params?: any) => Promise<any>} fetcher
 * @param {object} [options]
 * @param {boolean} [options.manual]   // true 则不自动请求首屏
 * @param {string}  [options.errorMsg] // 自定义错误提示
 */
export function useRequest(fetcher, options = {}) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const run = async (...args) => {
    loading.value = true
    error.value = null
    try {
      const res = await fetcher(...args)
      data.value = res
      return res
    } catch (e) {
      error.value = e
      if (options.errorMsg) ElMessage.error(options.errorMsg)
      return null
    } finally {
      loading.value = false
    }
  }

  if (!options.manual) run()

  return { data, loading, error, run }
}
