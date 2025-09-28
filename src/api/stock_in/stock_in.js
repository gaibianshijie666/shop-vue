import request from '@/utils/request'

// 查询商品入库记录列表
export function listStock_in(query) {
  return request({
    url: '/stock_in/stock_in/list',
    method: 'get',
    params: query
  })
}

// 查询商品入库记录详细
export function getStock_in(id) {
  return request({
    url: '/stock_in/stock_in/' + id,
    method: 'get'
  })
}

// 新增商品入库记录
export function addStock_in(data) {
  return request({
    url: '/stock_in/stock_in',
    method: 'post',
    data: data
  })
}

// 修改商品入库记录
export function updateStock_in(data) {
  return request({
    url: '/stock_in/stock_in',
    method: 'put',
    data: data
  })
}

// 删除商品入库记录
export function delStock_in(id) {
  return request({
    url: '/stock_in/stock_in/' + id,
    method: 'delete'
  })
}
