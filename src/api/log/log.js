import request from '@/utils/request'

// 查询系统操作日志列表
export function listLog(query) {
  return request({
    url: '/log/log/list',
    method: 'get',
    params: query
  })
}

// 查询系统操作日志详细
export function getLog(id) {
  return request({
    url: '/log/log/' + id,
    method: 'get'
  })
}

// 新增系统操作日志
export function addLog(data) {
  return request({
    url: '/log/log',
    method: 'post',
    data: data
  })
}

// 修改系统操作日志
export function updateLog(data) {
  return request({
    url: '/log/log',
    method: 'put',
    data: data
  })
}

// 删除系统操作日志
export function delLog(id) {
  return request({
    url: '/log/log/' + id,
    method: 'delete'
  })
}
