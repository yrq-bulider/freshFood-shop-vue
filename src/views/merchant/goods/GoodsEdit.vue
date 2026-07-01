<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getGoods, createGoods, updateGoods } from '@/api/merchant/goods'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.query.id)
const loading = ref(false)
const saving = ref(false)

// 规格（动态添加 values），例：[{ name: '规格', values: ['大果','小果'] }]
const specs = ref([])
// SKU 行：{ spec, price, stock, image }
const skus = ref([])

const form = reactive({
  name: '',
  categoryId: null,
  brand: '',
  mainImage: '',
  description: '',
  price: 0,
  stock: 0,
  status: 1,
})

const load = async () => {
  if (!isEdit.value) return
  loading.value = true
  try {
    const data = (await getGoods(route.query.id)) ?? {}
    Object.assign(form, {
      name: data.name ?? '',
      categoryId: data.categoryId ?? null,
      brand: data.brand ?? '',
      mainImage: data.mainImage ?? '',
      description: data.description ?? '',
      price: Number(data.price ?? 0),
      stock: Number(data.stock ?? 0),
      status: Number(data.status ?? 1),
    })
    specs.value = Array.isArray(data.specs) ? data.specs : []
    skus.value = Array.isArray(data.skus) ? data.skus : []
  } catch { /* 拦截器已处理 */ }
  finally { loading.value = false }
}

const addSpec = () => {
  specs.value.push({ name: '', values: [] })
}
const removeSpec = (i) => {
  specs.value.splice(i, 1)
}
const addValue = (spec) => {
  spec.values.push('')
}
const removeValue = (spec, i) => {
  spec.values.splice(i, 1)
}

const addSku = () => {
  skus.value.push({ spec: '', price: 0, stock: 0, image: '' })
}
const removeSku = (i) => {
  skus.value.splice(i, 1)
}

const onSave = async () => {
  if (!form.name) { ElMessage.warning('请填写商品名'); return }
  saving.value = true
  try {
    const payload = {
      ...form,
      specs: specs.value.filter(s => s.name),
      skus: skus.value,
    }
    if (isEdit.value) {
      await updateGoods(route.query.id, payload)
      ElMessage.success('已保存')
    } else {
      await createGoods(payload)
      ElMessage.success('已创建')
    }
    router.push('/merchant/goods')
  } catch { /* 拦截器已处理 */ }
  finally { saving.value = false }
}

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载商品...">
    <div class="goods-edit">
      <el-card class="form-card">
        <template #header><span>基本信息</span></template>
        <el-form :model="form" label-width="100px">
          <el-form-item label="商品名" required>
            <el-input v-model="form.name" placeholder="请输入商品名" />
          </el-form-item>
          <el-form-item label="分类">
            <el-input-number v-model="form.categoryId" :min="0" />
          </el-form-item>
          <el-form-item label="品牌">
            <el-input v-model="form.brand" placeholder="可选" />
          </el-form-item>
          <el-form-item label="主图 URL">
            <el-input v-model="form.mainImage" placeholder="https://..." />
          </el-form-item>
          <el-form-item label="描述">
            <el-input v-model="form.description" type="textarea" :rows="3" placeholder="商品详情" />
          </el-form-item>
          <el-form-item label="价格">
            <el-input-number v-model="form.price" :min="0" :precision="2" :step="0.01" />
          </el-form-item>
          <el-form-item label="总库存">
            <el-input-number v-model="form.stock" :min="0" />
          </el-form-item>
          <el-form-item label="状态">
            <el-radio-group v-model="form.status">
              <el-radio :value="1">上架</el-radio>
              <el-radio :value="0">下架</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="form-card">
        <template #header>
          <div class="card-header">
            <span>规格</span>
            <el-button size="small" type="primary" @click="addSpec">新增规格</el-button>
          </div>
        </template>
        <div v-if="!specs.length" class="empty-tip">暂无规格，点击「新增规格」添加</div>
        <div v-for="(s, i) in specs" :key="i" class="spec-row">
          <el-input v-model="s.name" placeholder="规格名（如：尺寸）" style="width: 180px" />
          <div class="values">
            <el-tag
              v-for="(v, vi) in s.values"
              :key="vi"
              closable
              @close="removeValue(s, vi)"
              style="margin-right: 6px"
            >{{ v }}</el-tag>
            <el-input
              v-model="s.values[s.values.length - 1]"
              placeholder="输入规格值后回车"
              style="width: 200px"
              @keyup.enter="addValue(s)"
            />
            <el-button size="small" @click="addValue(s)">添加</el-button>
          </div>
          <el-button size="small" type="danger" @click="removeSpec(i)">删除规格</el-button>
        </div>
      </el-card>

      <el-card class="form-card">
        <template #header>
          <div class="card-header">
            <span>SKU</span>
            <el-button size="small" type="primary" @click="addSku">新增 SKU</el-button>
          </div>
        </template>
        <div v-if="!skus.length" class="empty-tip">暂无 SKU</div>
        <el-table v-else :data="skus" border>
          <el-table-column label="规格组合" min-width="180">
            <template #default="{ row }">
              <el-input v-model="row.spec" placeholder="例：大果/红色" />
            </template>
          </el-table-column>
          <el-table-column label="价格" width="140">
            <template #default="{ row }">
              <el-input-number v-model="row.price" :min="0" :precision="2" :step="0.01" size="small" />
            </template>
          </el-table-column>
          <el-table-column label="库存" width="140">
            <template #default="{ row }">
              <el-input-number v-model="row.stock" :min="0" size="small" />
            </template>
          </el-table-column>
          <el-table-column label="图片 URL" min-width="200">
            <template #default="{ row }">
              <el-input v-model="row.image" placeholder="https://..." size="small" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" fixed="right">
            <template #default="{ $index }">
              <el-button size="small" type="danger" @click="removeSku($index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>

      <div class="actions">
        <el-button @click="router.back()">返回</el-button>
        <el-button type="primary" :loading="saving" @click="onSave">保存</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.goods-edit { display: flex; flex-direction: column; gap: 16px; }
.form-card { margin-bottom: 0; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.spec-row {
  display: flex; align-items: center; gap: 12px; padding: 8px 0;
  border-bottom: 1px dashed #eee;
}
.values { flex: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.empty-tip { color: var(--color-text-secondary); font-size: 13px; padding: 12px 0; }
.actions { display: flex; gap: 12px; justify-content: flex-end; padding-bottom: 24px; }
</style>