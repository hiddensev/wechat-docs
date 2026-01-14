---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_cancellocalorder.html
title: "# 取消配送单"
---
# [#](#取消配送单) 取消配送单

[调试诊断](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_tools)

> 接口应在服务器端调用，不可在前端（小程序、网页、APP等）直接调用，具体可参考[接口调用指南](https://developers.weixin.qq.com/doc/oplatform/developers/dev/guide.html)。

接口英文名：cancelLocalOrder

该接口用于取消配送单。

## [#](#_1-调用方式) 1. 调用方式

### [#](#HTTPS-调用) HTTPS 调用

```bash
POST https://api.weixin.qq.com/cgi-bin/express/local/business/order/cancel?access_token=ACCESS_TOKEN

```

### [#](#云调用) 云调用

-   本接口不支持云调用。

### [#](#第三方调用) 第三方调用

-   本接口支持第三方平台代商家调用。
    
-   该接口所属的权限集 id 为：51、71
    
-   服务商获得其中之一权限集授权后，可通过使用 [authorizer\_access\_token](https://developers.weixin.qq.com/doc/oplatform/developers/dev/AuthorizerAccessToken.html) 代商家进行调用，具体可查看 [第三方调用](https://developers.weixin.qq.com/doc/oplatform/Third-party_Platforms/2.0/api/Before_Develop/call_interface.html) 说明文档。
    

## [#](#_2-请求参数) 2. 请求参数

### [#](#查询参数-Query-String-Parameters) 查询参数 `Query String Parameters`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| access\_token | string | 是 | 接口调用凭证，可使用 [access\_token](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-access-token/api_getaccesstoken)、[authorizer\_access\_token](https://developers.weixin.qq.com/doc/oplatform/openApi/ticket-token/api_getauthorizeraccesstoken) |

### [#](#请求体-Request-Payload) 请求体 `Request Payload`

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| shopid | string | 是 | 商家id， 由配送公司分配的appkey |
| shop\_order\_id | string | 是 | 唯一标识订单的 ID，由商户生成 |
| delivery\_id | string | 是 | 快递公司ID |
| waybill\_id | string | 否 | 配送单id（顺丰同城必填） |
| cancel\_reason\_id | number | 是 | 取消原因Id。1表示暂时不需要邮寄；2表示价格不合适；3表示订单信息有误，重新下单；4表示骑手取货不及时；5表示骑手配送不及时；6表示其他原因( 如果选择6，需要填写取消原因，否则不需要填写 ) |
| cancel\_reason | string | 是 | 取消原因 |
| shop\_no | string | 是 | 商家门店编号，如果只有一个门店，闪送shop\_no必填，值为店铺id |
| delivery\_sign | string | 是 | 用配送公司提供的appSecret加密的校验串[说明](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/1000323) |

## [#](#_3-返回参数) 3. 返回参数

### [#](#返回体-Response-Payload) 返回体 `Response Payload`

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| resultcode | number | 运力返回的错误码 |
| resultmsg | string | 运力返回的错误描述 |
| deduct\_fee | number | 扣除的违约金(单位：元)，精确到分 |
| desc | string | 说明 |

## [#](#_4-注意事项) 4. 注意事项

调用本接口可向配送公司请求取消配送单，各家取消规则如下：

-   顺丰同城急送：配送完成前任意节点可取消配送单
-   闪送：配送完成前任意节点可取消配送单
-   美团配送：配送完成前任意节点可取消配送单
-   达达：骑手取货之前可取消配送单

## [#](#其他说明) 其他说明

### [#](#cancel-reason-id-取消原因Id的合法值) cancel\_reason\_id 取消原因Id的合法值

| 值 | 说明 |
| --- | --- |
| 1 | 暂时不需要邮寄 |
| 2 | 价格不合适 |
| 3 | 订单信息有误，重新下单 |
| 4 | 骑手取货不及时 |
| 5 | 骑手配送不及时 |
| 6 | 其他原因( 如果选择6，需要填写取消原因，否则不需要填写 ) |

## [#](#_5-代码示例) 5. 代码示例

请求示例

```json
{
  "shopid": "123456",
  "shop_order_id": "123456",
  "waybill_id": "123456",
  "delivery_id": "123456",
  "cancel_reason_id": 1,
  "cancel_reason": "",
  "delivery_sign": "123456",
  "shop_no": "shop_no_111"
}

```

返回示例

```json
{
  "resultcode": 0,
  "resultmsg": "ok",
  "deduct_fee": 5,
  "desc": "blabla"
}

```

## [#](#_6-错误码) 6. 错误码

以下是本接口的错误码列表，其他错误码可参考 [通用错误码](https://developers.weixin.qq.com/doc/oplatform/developers/errCode/errCode.html)；调用接口遇到报错，可使用官方提供的 [API 诊断工具](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_errcode) 辅助定位和分析问题。

| 错误码 | 错误描述 | 解决方案 |
| --- | --- | --- |
| \-1 | system error | 系统繁忙，此时请开发者稍候再试 |

## [#](#_7-适用范围) 7. 适用范围

本接口暂未明确可调用账号类型，或在业务中根据调用传参自行确定是否可调用，请已实际调用情况为准。
