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
    selectedItems: (state) => state.list.filter((i) => i.selected && i.valid),
    selectedIds: (state) =>
      state.list.filter((i) => i.selected && i.valid).map((i) => i.id),
    isAllSelected: (state) => {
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
    async toggleSelect(id, selected) {
      await cartApi.toggleCartSelect(id, selected)
      await this.fetchCart()
    },
    async toggleSelectAll(selected) {
      await cartApi.toggleSelectAll(selected)
      await this.fetchCart()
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