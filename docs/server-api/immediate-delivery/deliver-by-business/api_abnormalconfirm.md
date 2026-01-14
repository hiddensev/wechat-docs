---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_abnormalconfirm.html
title: "# 异常件退回商家确认"
---
# [#](#异常件退回商家确认) 异常件退回商家确认

[调试诊断](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_tools)

> 接口应在服务器端调用，不可在前端（小程序、网页、APP等）直接调用，具体可参考[接口调用指南](https://developers.weixin.qq.com/doc/oplatform/developers/dev/guide.html)。

接口英文名：abnormalConfirm

该接口用于异常件退回商家后商家确认收货。使用场景为，当订单配送异常，骑手把货物退还给商家，商家收货以后调用本接口返回确认收货。

## [#](#_1-调用方式) 1. 调用方式

### [#](#HTTPS-调用) HTTPS 调用

```bash
POST https://api.weixin.qq.com/cgi-bin/express/local/business/order/confirm_return?access_token=ACCESS_TOKEN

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
| shopid | string | 是 | 商家id，由配送公司分配的appkey |
| shop\_order\_id | string | 是 | 唯一标识订单的 ID，由商户生成 |
| waybill\_id | string | 是 | 配送单id |
| delivery\_sign | string | 是 | 用配送公司提供的appSecret加密的校验串[说明](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/1000323) |
| shop\_no | string | 是 | 商家门店编号，在配送公司登记，闪送必填，值为店铺id |
| remark | string | 否 | 备注 |

## [#](#_3-返回参数) 3. 返回参数

### [#](#返回体-Response-Payload) 返回体 `Response Payload`

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| resultcode | number | 运力返回的错误码 |
| resultmsg | string | 运力返回的错误描述 |

## [#](#_4-注意事项) 4. 注意事项

本接口无特殊注意事项

## [#](#_5-代码示例) 5. 代码示例

请求示例

```json
{
   "shopid": "123456",
   "shop_order_id": "123456",
   "shop_no": "shop_no_111"
   "waybill_id": "123456",
   "remark": "remark",
   "delivery_sign": "123456"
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
