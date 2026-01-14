---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_batchgetorder.html
title: "# 批量获取运单数据"
---
# [#](#批量获取运单数据) 批量获取运单数据

[调试诊断](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_tools)

> 接口应在服务器端调用，不可在前端（小程序、网页、APP等）直接调用，具体可参考[接口调用指南](https://developers.weixin.qq.com/doc/oplatform/developers/dev/guide.html)。

接口英文名：batchGetOrder

该接口用于批量获取运单数据。

## [#](#_1-调用方式) 1. 调用方式

### [#](#HTTPS-调用) HTTPS 调用

```bash
POST https://api.weixin.qq.com/cgi-bin/express/business/order/batchget?access_token=ACCESS_TOKEN

```

### [#](#云调用) 云调用

-   调用方法：logistics.batchGetOrder
    
-   出入参和 HTTPS 调用相同，调用方式可查看 [云调用](https://developers.weixin.qq.com/doc/oplatform/developers/dev/cloudCall.html) 说明文档。
    

### [#](#第三方调用) 第三方调用

-   本接口支持第三方平台代商家调用。
    
-   该接口所属的权限集 id 为：45、71
    
-   服务商获得其中之一权限集授权后，可通过使用 [authorizer\_access\_token](https://developers.weixin.qq.com/doc/oplatform/developers/dev/AuthorizerAccessToken.html) 代商家进行调用，具体可查看 [第三方调用](https://developers.weixin.qq.com/doc/oplatform/Third-party_Platforms/2.0/api/Before_Develop/call_interface.html) 说明文档。
    

## [#](#_2-请求参数) 2. 请求参数

### [#](#查询参数-Query-String-Parameters) 查询参数 `Query String Parameters`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| access\_token | string | 是 | 接口调用凭证，可使用 [access\_token](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-access-token/api_getaccesstoken)、[authorizer\_access\_token](https://developers.weixin.qq.com/doc/oplatform/openApi/ticket-token/api_getauthorizeraccesstoken) |

### [#](#请求体-Request-Payload) 请求体 `Request Payload`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| order\_list | [objarray](#Body__order_list<Array>) | 是 | 订单列表, 最多不能超过100个 |

### [#](#Body-order-list-Array-Object-Payload) Body.order\_list(Array) `Object Payload`

订单列表, 最多不能超过100个

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| order\_id | string | 是 | 订单 ID，需保证全局唯一 |
| delivery\_id | string | 是 | 快递公司ID，参见[getAllDelivery](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getalldelivery), 必须和waybill\_id对应 |
| waybill\_id | string | 否 | 运单ID |

## [#](#_3-返回参数) 3. 返回参数

### [#](#返回体-Response-Payload) 返回体 `Response Payload`

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| order\_list | [objarray](#Res__order_list<Array>) | 运单列表 |
| errcode | number | [错误码](#apierrcode) |
| errmsg | string | [错误信息](#apierrcode) |

### [#](#Res-order-list-Array-Object-Payload) Res.order\_list(Array) `Object Payload`

运单列表

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| errcode | number | 错误码 |
| errmsg | string | 错误信息 |
| print\_html | string | 运单 html 的 BASE64 结果 |
| waybill\_data | [objarray](#Res__order_list<Array>__waybill_data<Array>) | 运单信息 |
| order\_id | string | 订单ID |
| delivery\_id | string | 快递公司ID |
| waybill\_id | string | 运单号 |
| order\_status | number | 运单状态, 0正常，1取消 |

### [#](#Res-order-list-Array-waybill-data-Object-Payload) Res.order\_list(Array).waybill\_data`Object Payload`

运单信息

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| key | string | 运单信息 key |
| value | string | 运单信息 value |

## [#](#_4-注意事项) 4. 注意事项

本接口无特殊注意事项

## [#](#_5-代码示例) 5. 代码示例

### [#](#_5-1-HTTPS调用) 5.1 HTTPS调用

请求示例

```json
{
  "order_list": [
    {
      "order_id": "01234567890123456789",
      "delivery_id": "SF",
      "waybill_id": "123456789"
    },
    {
      "order_id": "01234567890123456789",
      "delivery_id": "SF",
      "waybill_id": "123456789"
    }
  ]
}

```

返回示例

```json
{
  "order_list": [
    {
      "errcode": 0,
      "errmsg": "ok",
      "order_id": "01234567890123456789",
      "delivery_id": "SF",
      "waybill_id": "123456789",
      "print_html": "jh7DjipP4ul4CQYUh69cniskrQZuOPwa1inAbXIqKbU0t71c0s65Au54cdWBZW0QJY4LYeofdM",
      "waybill_data": [
        {
          "key": "SF_bagAddr",
          "value": "广州"
        },
        {
          "key": "SF_mark",
          "value": "101- 07-03 509"
        }
      ],
      "order_status": 0
    },
    {
      "errcode": 0,
      "errmsg": "ok",
      "order_id": "01234567890123456789_2",
      "delivery_id": "SF",
      "waybill_id": "123456789_2",
      "print_html": "jh7DjipP4ul4CQYUh69cniskrQZuOPwa1inAbXIqKbU0t71c0s65Au54cdWBZW0QJY4LYeofdM",
      "waybill_data": [
        {
          "key": "SF_bagAddr",
          "value": "广州"
        },
        {
          "key": "SF_mark",
          "value": "101- 07-03 509"
        }
      ],
      "order_status": 0
    }
  ]
}

```

### [#](#_5-2-云函数调用) 5.2 云函数调用

请求示例

```json
const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
})
exports.main = async (event, context) => {
  try {
    const result = await cloud.openapi.logistics.batchGetOrder({
        "orderList": [
          {
            "orderId": '01234567890123456789',
            "deliveryId": 'SF',
            "waybillId": '123456789'
          },
          {
            "orderId": '01234567890123456789',
            "deliveryId": 'SF',
            "waybillId": '123456789'
          }
        ]
      })
    return result
  } catch (err) {
    return err
  }
}

```

返回示例

```json
{
  "orderList": [
    {
      "errcode": 0,
      "errmsg": "ok",
      "orderId": "01234567890123456789",
      "deliveryId": "SF",
      "waybillId": "123456789",
      "printHtml": "jh7DjipP4ul4CQYUh69cniskrQZuOPwa1inAbXIqKbU0t71c0s65Au54cdWBZW0QJY4LYeofdM",
      "waybillData": [
        {
          "key": "SF_bagAddr",
          "value": "广州"
        },
        {
          "key": "SF_mark",
          "value": "101- 07-03 509"
        }
      ],
      "orderStatus": 0
    },
    {
      "errcode": 0,
      "errmsg": "ok",
      "orderId": "01234567890123456789_2",
      "deliveryId": "SF",
      "waybillId": "123456789_2",
      "printHtml": "jh7DjipP4ul4CQYUh69cniskrQZuOPwa1inAbXIqKbU0t71c0s65Au54cdWBZW0QJY4LYeofdM",
      "waybillData": [
        {
          "key": "SF_bagAddr",
          "value": "广州"
        },
        {
          "key": "SF_mark",
          "value": "101- 07-03 509"
        }
      ],
      "orderStatus": 0
    }
  ],
  "errMsg": "openapi.logistics.batchGetOrder:ok"
}

```

## [#](#_6-错误码) 6. 错误码

以下是本接口的错误码列表，其他错误码可参考 [通用错误码](https://developers.weixin.qq.com/doc/oplatform/developers/errCode/errCode.html)；调用接口遇到报错，可使用官方提供的 [API 诊断工具](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_errcode) 辅助定位和分析问题。

| 错误码 | 错误描述 | 解决方案 |
| --- | --- | --- |
| 40001 | invalid credential  access\_token isinvalid or not latest | 获取 access\_token 时 AppSecret 错误，或者 access\_token 无效。请开发者认真比对 AppSecret 的正确性，或查看是否正在为恰当的公众号调用接口 |

## [#](#_7-适用范围) 7. 适用范围

本接口支持「小程序（仅认证）」账号类型调用。其他账号类型如无特殊说明，均不可调用。
