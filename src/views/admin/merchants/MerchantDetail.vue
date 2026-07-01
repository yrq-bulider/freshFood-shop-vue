<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getMerchant } from '@/api/admin/merchant'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const detail = ref(null)
const images = ref([])

const load = async () => {
  loading.value = true
  try {
    const data = (await getMerchant(route.params.id)) ?? {}
    detail.value = data
    images.value = Array.isArray(data.qualificationImages)
      ? data.qualificationImages
      : (data.qualificationImages ? [data.qualificationImages] : [])
  } catch (e) {
    ElMessage.error('加载详情失败：' + (e?.message ?? ''))
  } finally {
    loading.value = false
  }
}

const fmtVal = (v) => (v === null || v === undefined || v === '' ? '—' : v)
const statusLabel = (s) => ({ 0: '待审核', 1: '已通过', 2: '已拒绝', 3: '已停用' }[s] ?? '未知')
const statusType = (s) => ({ 0: 'warning', 1: 'success', 2: 'danger', 3: 'info' }[s] ?? 'info')

const onBack = () => router.push('/admin/merchants')

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载详情...">
    <div class="merchant-detail">
      <el-page-header @back="onBack" content="商家详情" />

      <el-card v-if="detail" class="detail-card">
        <template #header>
          <div class="header-row">
            <span class="title">{{ detail.shopName || '—' }}</span>
            <el-tag :type="statusType(detail.status)">{{ statusLabel(detail.status) }}</el-tag>
          </div>
        </template>

        <el-descriptions :column="2" border>
          <el-descriptions-item label="ID">{{ detail.id }}</el-descriptions-item>
          <el-descriptions-item label="店铺名">{{ fmtVal(detail.shopName) }}</el-descriptions-item>
          <el-descriptions-item label="联系人">{{ fmtVal(detail.contactName) }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ fmtVal(detail.contactPhone) }}</el-descriptions-item>
          <el-descriptions-item label="经营类目">{{ fmtVal(detail.category) }}</el-descriptions-item>
          <el-descriptions-item label="入驻时间">{{ fmtVal(detail.createTime) }}</el-descriptions-item>
          <el-descriptions-item label="店铺地址" :span="2">{{ fmtVal(detail.address) }}</el-descriptions-item>
          <el-descriptions-item label="店铺简介" :span="2">{{ fmtVal(detail.description) }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card v-if="detail" class="qual-card">
        <template #header><span>资质材料</span></template>
        <div v-if="images.length" class="image-grid">
          <el-image
            v-for="(img, idx) in images"
            :key="idx"
            :src="img"
            :preview-src-list="images"
            :initial-index="idx"
            fit="cover"
            class="qual-image"
          />
        </div>
        <div v-else class="empty">未上传资质材料</div>
      </el-card>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.merchant-detail { display: flex; flex-direction: column; gap: 16px; }
.detail-card, .qual-card { margin-top: 8px; }
.header-row { display: flex; align-items: center; gap: 12px; }
.title { font-size: 16px; font-weight: 600; }
.image-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; }
.qual-image { width: 180px; height: 180px; border-radius: 4px; border: 1px solid #eee; }
.empty { color: var(--color-text-secondary); font-size: 13px; padding: 24px 0; text-align: center; }
</style>
