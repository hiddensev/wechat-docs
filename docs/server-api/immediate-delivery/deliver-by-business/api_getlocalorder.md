---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_getlocalorder.html
title: "# 拉取配送单信息"
---
# [#](#拉取配送单信息) 拉取配送单信息

[调试诊断](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_tools)

> 接口应在服务器端调用，不可在前端（小程序、网页、APP等）直接调用，具体可参考[接口调用指南](https://developers.weixin.qq.com/doc/oplatform/developers/dev/guide.html)。

接口英文名：getLocalOrder

商家可使用本接口查询某一配送单的配送状态，便于商家掌握配送情况。

## [#](#_1-调用方式) 1. 调用方式

### [#](#HTTPS-调用) HTTPS 调用

```bash
POST https://api.weixin.qq.com/cgi-bin/express/local/business/order/get?access_token=ACCESS_TOKEN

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
| shop\_no | string | 是 | 商家门店编号， 在配送公司登记，如果只有一个门店，可以不填 |
| delivery\_sign | string | 是 | 用配送公司提供的appSecret加密的校验串[说明](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/1000323) |

## [#](#_3-返回参数) 3. 返回参数

### [#](#返回体-Response-Payload) 返回体 `Response Payload`

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| resultcode | number | 运力返回的错误码 |
| resultmsg | string | 运力返回的错误描述 |
| order\_status | number | 配送状态，详见[order\_status 枚举值](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/1000322) |
| waybill\_id | string | 配送单号 |
| rider\_name | string | 骑手姓名 |
| rider\_phone | string | 骑手电话 |
| rider\_lng | number | 骑手位置经度, 配送中时返回 |
| rider\_lat | number | 骑手位置纬度, 配送中时返回 |
| reach\_time | number | 预计还剩多久送达时间, 配送中时返回，单位秒， 已取货配送中需返回，比如5分钟后送达，填300 |

## [#](#_4-注意事项) 4. 注意事项

本接口无特殊注意事项

## [#](#_5-代码示例) 5. 代码示例

请求示例

```json
{
  "shopid": "a6c91f6f857f4d488e689xxxxx",
  "shop_order_id": "61ac7ab5d5a12c5xxxxxx",
  "shop_no": "gaga001xxx",
  "delivery_sign": "f7d21b90d8194eeab4b74ef3428xxxxxzx"
}

```

返回示例

```json
{
  "errcode": 930563,
  "errmsg": "order not exists"
}

```

## [#](#_6-错误码) 6. 错误码

以下是本接口的错误码列表，其他错误码可参考 [通用错误码](https://developers.weixin.qq.com/doc/oplatform/developers/errCode/errCode.html)；调用接口遇到报错，可使用官方提供的 [API 诊断工具](https://developers.weixin.qq.com/console/devtools/debug?utm_source=api_errcode) 辅助定位和分析问题。

| 错误码 | 错误描述 | 解决方案 |
| --- | --- | --- |
| 40001 | invalid credential  access\_token isinvalid or not latest | 获取 access\_token 时 AppSecret 错误，或者 access\_token 无效。请开发者认真比对 AppSecret 的正确性，或查看是否正在为恰当的公众号调用接口 |

## [#](#_7-适用范围) 7. 适用范围

本接口暂未明确可调用账号类型，或在业务中根据调用传参自行确定是否可调用，请已实际调用情况为准。
