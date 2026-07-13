import { defineStore } from 'pinia'
import * as cartApi from '@/api/user/cart'

export const useCartStore = defineStore('cart', {
  state: () => ({
    list: [],
    totalAmount: '0.00',
    selectedAmount: '0.00',
    shippingFee: '0.00',
    invalidCount: 0,
    loading: false,
  }),
  getters: {
    validItems: (state) => state.list.filter((i) => i.valid),
    selectedItems(state) {
      return state.list.filter((i) => i.selected && i.valid)
    },
    selectedIds(state) {
      return state.list.filter((i) => i.selected && i.valid).map((i) => i.id)
    },
    isAllSelected(state) {
      const valid = state.list.filter((i) => i.valid)
      return valid.length > 0 && valid.every((i) => i.selected)
    },
  },
  actions: {
    async fetchCart() {
      this.loading = true
      try {
        const data = (await cartApi.getCart()) ?? {}
        this.list = data.list ?? []
        // 精简版无选中切换接口，本地默认全选
        this.list.forEach((it) => { if (it.valid !== false) it.selected = true })
        this.totalAmount = data.totalAmount ?? '0.00'
        this.selectedAmount = data.selectedAmount ?? '0.00'
        this.shippingFee = data.shippingFee ?? '0.00'
        this.invalidCount = data.invalidCount ?? 0
      } catch {
        this.list = []
        this.totalAmount = '0.00'
        this.selectedAmount = '0.00'
        this.shippingFee = '0.00'
        this.invalidCount = 0
      } finally {
        this.loading = false
      }
    },
    async updateQty(id, quantity) {
      await cartApi.updateCartItem(id, quantity)
      await this.fetchCart()
    },
    async removeItem(id) {
      await cartApi.deleteCartItem(id)
      await this.fetchCart()
    },
    // 精简版无切换选中接口，纯本地切换
    toggleSelect(id, selected) {
      const item = this.list.find((i) => i.id === id)
      if (item) item.selected = selected
    },
    toggleSelectAll(selected) {
      this.list.forEach((it) => { if (it.valid) it.selected = selected })
    },
    clear() {
      this.list = []
      this.totalAmount = '0.00'
      this.selectedAmount = '0.00'
      this.shippingFee = '0.00'
      this.invalidCount = 0
    },
  },
})