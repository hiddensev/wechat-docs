---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-provider/api_updateorder.html
title: "# 更新配送单状态"
---
# [#](#更新配送单状态) 更新配送单状态

[调试诊断](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_tools)

> 接口应在服务器端调用，不可在前端（小程序、网页、APP等）直接调用，具体可参考[接口调用指南](https://developers.weixin.qq.com/doc/oplatform/developers/dev/guide.html)。

接口英文名：updateOrder

该接口用于配送公司更新配送单状态。

## [#](#_1-调用方式) 1. 调用方式

### [#](#HTTPS-调用) HTTPS 调用

```bash
POST https://api.weixin.qq.com/cgi-bin/express/local/delivery/update_order?access_token=ACCESS_TOKEN

```

### [#](#云调用) 云调用

-   本接口不支持云调用。

### [#](#第三方调用) 第三方调用

-   本接口不支持第三方平台调用。

## [#](#_2-请求参数) 2. 请求参数

### [#](#查询参数-Query-String-Parameters) 查询参数 `Query String Parameters`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| access\_token | string | 是 | 接口调用凭证，可使用 [access\_token](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-access-token/api_getaccesstoken) |

### [#](#请求体-Request-Payload) 请求体 `Request Payload`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| wx\_token | string | 是 | [下单事件](https://developers.weixin.qq.com/miniprogram/dev/server/event_push/express/provider/Request_an_order_event)中推送的token字段 |
| order\_status | number | 是 | 订单状态，查看[order\_status 枚举值](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-provider/1000322) |
| waybill\_id | string | 是 | 配送单id |
| action\_msg | string | 否 | 附加信息 |
| action\_time | number | 是 | 状态变更时间点，Unix秒级时间戳 |
| agent | [object](#Body__agent) | 否 | 骑手信息, 骑手接单时需返回 |
| shopid | string | 是 | 商家id， 由配送公司分配，可以是dev\_id或者appkey |
| shop\_order\_id | string | 是 | 唯一标识订单的 ID，由商户生成 |
| shop\_no | string | 否 | 商家门店编号， 在配送公司侧登记 |
| wxa\_path | string | 是 | 配送公司小程序跳转路径，用于用户收到消息会间接跳转到这个页面 |
| expected\_delivery\_time | number | 否 | 预计送达时间戳， 骑手接单时需返回 |

### [#](#Body-agent-Object-Payload) Body.agent `Object Payload`

骑手信息, 骑手接单时需返回

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| name | string | 是 | 骑手姓名 |
| phone | string | 是 | 骑手电话 |
| is\_phone\_encrypted | number | 否 | 电话是否加密。默认是0不加密，1表示加密。 |

## [#](#_3-返回参数) 3. 返回参数

### [#](#返回体-Response-Payload) 返回体 `Response Payload`

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| resultcode | number | [错误码](#apierrcode) |
| resultmsg | string | [错误描述](#apierrcode) |

## [#](#_4-注意事项) 4. 注意事项

本接口无特殊注意事项

## [#](#_5-代码示例) 5. 代码示例

请求示例

```json
{
  "wx_token": "",
  "shopid": 0,
  "shop_order_id": "C1638702836167U4v252",
  "shop_no": "6261889268017",
  "waybill_id": "3436608931550646273",
  "action_time": 1638703215,
  "order_status": 202,
  "action_msg": "",
  "agent": {
    "name": "李x利",
    "phone": "1358xxxx",
    "lng": 112.224839,
    "lat": 22.690728
  },
  "wxa_path": "pages/index/index",
  "expected_delivery_time": 1638705236
}

```

返回示例

```json
{
  "resultcode": 0,
  "resultmsg": "ok"
}

```

## [#](#_6-错误码) 6. 错误码

以下是本接口的错误码列表，其他错误码可参考 [通用错误码](https://developers.weixin.qq.com/doc/oplatform/developers/errCode/errCode.html)；调用接口遇到报错，可使用官方提供的 [API 诊断工具](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_errcode) 辅助定位和分析问题。

| 错误码 | 错误描述 | 解决方案 |
| --- | --- | --- |
| \-1 | system error | 系统繁忙，此时请开发者稍候再试 |

## [#](#_7-适用范围) 7. 适用范围

本接口暂未明确可调用账号类型，或在业务中根据调用传参自行确定是否可调用，请已实际调用情况为准。
