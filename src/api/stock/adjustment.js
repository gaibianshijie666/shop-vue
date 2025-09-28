import request from '@/utils/request'

// 查询库存盘点或调拨列表
export function listAdjustment(query) {
  return request({
    url: '/stock/adjustment/list',
    method: 'get',
    params: query
  })
}

// 查询库存盘点或调拨详细
export function getAdjustment(id) {
  return request({
    url: '/stock/adjustment/' + id,
    method: 'get'
  })
}

// 新增库存盘点或调拨
export function addAdjustment(data) {
  return request({
    url: '/stock/adjustment',
    method: 'post',
    data: data
  })
}

// 修改库存盘点或调拨
export function updateAdjustment(data) {
  return request({
    url: '/stock/adjustment',
    method: 'put',
    data: data
  })
}

// 删除库存盘点或调拨
export function delAdjustment(id) {
  return request({
    url: '/stock/adjustment/' + id,
    method: 'delete'
  })
}
