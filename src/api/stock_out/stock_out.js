import request from '@/utils/request'

// 查询商品出库记录列表
export function listStock_out(query) {
  return request({
    url: '/stock_out/stock_out/list',
    method: 'get',
    params: query
  })
}

// 查询商品出库记录详细
export function getStock_out(id) {
  return request({
    url: '/stock_out/stock_out/' + id,
    method: 'get'
  })
}

// 新增商品出库记录
export function addStock_out(data) {
  return request({
    url: '/stock_out/stock_out',
    method: 'post',
    data: data
  })
}

// 修改商品出库记录
export function updateStock_out(data) {
  return request({
    url: '/stock_out/stock_out',
    method: 'put',
    data: data
  })
}

// 删除商品出库记录
export function delStock_out(id) {
  return request({
    url: '/stock_out/stock_out/' + id,
    method: 'delete'
  })
}
