import { reactive, ref } from 'vue'
import { useRequest } from './useRequest'

/**
 * 分页 hook：分页参数 + 数据列表 + 加载更多
 * @param {(params: {current,size,...}) => Promise<{records,total,current,size,pages}>} fetcher
 * @param {object} [options]
 * @param {number} [options.pageSize=10]
 * @param {object} [options.extra]    // 额外请求参数（搜索词、筛选）
 * @param {boolean}[options.manual]
 */
export function usePagination(fetcher, options = {}) {
  const pageSize = options.pageSize ?? 10
  const params = reactive({
    current: 1,
    size: pageSize,
    ...(options.extra ?? {}),
  })
  const list = ref([])
  const total = ref(0)
  const finished = ref(false)

  const fetchPage = async (reset = false) => {
    if (reset) {
      list.value = []
      params.current = 1
      finished.value = false
    }
    if (finished.value) return
    const res = await fetcher({ ...params })
    if (!res) return
    const records = res.records ?? []
    list.value.push(...records)
    total.value = res.total ?? 0
    if (list.value.length >= total.value || records.length < params.size) {
      finished.value = true
    } else {
      params.current += 1
    }
  }

  const { loading, run: load } = useRequest(() => fetchPage(true), { manual: true })
  const loadMore = () => fetchPage(false)
  const reload = (newExtra) => {
    if (newExtra) Object.assign(params, newExtra)
    return load()
  }

  if (!options.manual) load()

  return { list, total, loading, finished, params, load, loadMore, reload }
}