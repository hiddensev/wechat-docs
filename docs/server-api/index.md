---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/
---
## [#](#接口调用凭证) 接口调用凭证

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取接口调用凭据](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-access-token/api_getaccesstoken) | /cgi-bin/token | 本接口用于获取获取全局唯一后台接口调用凭据（Access Token），token 有效期为 7200 秒，开发者需要进行妥善保存，使用注意事项请参考此文档 |
| [获取稳定版接口调用凭据](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-access-token/api_getstableaccesstoken) | /cgi-bin/stable\_token | 本接口用于获取获取全局唯一后台接口调用凭据（Access Token），token 有效期为 7200 秒，但此接口和 getAccessToken 互相隔离， |

## [#](#openApi管理) openApi管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询API调用额度](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_getapiquota) | /cgi-bin/openapi/quota/get | 本接口用于查询服务端接口的的每日调用接口的额度，调用次数，频率限制 |
| [重置API调用次数](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_clearquota) | /cgi-bin/clear\_quota | 本接口是通过access\_token清空服务端接口的每日调用接口次数 |
| [重置指定API调用次数](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_clearapiquota) | /cgi-bin/openapi/quota/clear | 本接口使用 access\_token 来重置指定接口的每日调用次数 |
| [使用AppSecret重置API调用次数](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_clearquotabyappsecret) | /cgi-bin/clear\_quota/v2 | 本接口是通过AppSecret清空服务端接口的每日调用接口次数 |
| [查询rid信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_getridinfo) | /cgi-bin/openapi/rid/get | 本接口用于查询调用服务端接口报错返回的rid详情信息，辅助开发者高效定位问题 |
| [网络通信检测](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_callbackcheck) | /cgi-bin/callback/check | 为了帮助开发者排查回调连接失败的问题，提供这个网络检测的API |
| [获取微信API服务器IP](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_getapidomainip) | /cgi-bin/get\_api\_domain\_ip | 该接口用于获取微信 api 服务器 ip 地址（开发者服务器主动访问 api.weixin.qq.com 的远端地址） |
| [获取微信推送服务器IP](https://developers.weixin.qq.com/miniprogram/dev/server/API/openApi-mgnt/api_getcallbackip) | /cgi-bin/getcallbackip | 该接口用于获取微信推送服务器 ip 地址（向开发者服务器推送信息的微信服务器来源地址） |

## [#](#用户信息) 用户信息

### [#](#用户信息-2) 用户信息

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取插件用户openpid](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-info/basic-info/api_getpluginopenpid) | /wxa/getpluginopenpid | 通过 wx.pluginLogin 接口获得插件用户标志凭证 code 后传到开发者服务器，开发者服务器调用此接口换取插件用户的唯一标识 openpid |
| [检查加密信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-info/basic-info/api_checkencrypteddata) | /wxa/business/checkencryptedmsg | 检查加密信息是否由微信生成（当前只支持手机号加密数据），只能检测最近3天生成的加密数据 |
| [支付后获取Unionid](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-info/basic-info/api_getpaidunionid) | /wxa/getpaidunionid | 该接口用于在用户支付完成后，获调用本接口前需要用户完成支付，用户支付完成后，取该用户的 UnionId，无需用户授权 |

### [#](#网络) 网络

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取用户encryptKey](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-info/internet/api_getuserencryptkey) | /wxa/business/getuserencryptkey | 该接口用于获取用户encryptKey |

### [#](#手机号) 手机号

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取手机号](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-info/phone-number/api_getphonenumber) | /wxa/business/getuserphonenumber | 该接口用于将code换取用户手机号 |

## [#](#小程序登录) 小程序登录

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [小程序登录凭证校验](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-login/api_code2session) | /sns/jscode2session | 登录凭证校验 |
| [检验登录态](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-login/api_checksessionkey) | /wxa/checksession | 校验服务器所保存的登录态 sessionkey 是否有效 |
| [重置登录态](https://developers.weixin.qq.com/miniprogram/dev/server/API/user-login/api_resetusersessionkey) | /wxa/resetusersessionkey | 重置指定的登录态 sessionkey |

## [#](#小程序码与小程序链接) 小程序码与小程序链接

### [#](#小程序码) 小程序码

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取小程序码](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/qr-code/api_getqrcode) | /wxa/getwxacode | 该接口用于获取小程序码，适用于需要的码数量较少的业务场景 |
| [获取不限制的小程序码](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/qr-code/api_getunlimitedqrcode) | /wxa/getwxacodeunlimit | 该接口用于获取小程序码，适用于需要的码数量极多的业务场景 |
| [获取小程序二维码](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/qr-code/api_createqrcode) | /cgi-bin/wxaapp/createwxaqrcode | 获取小程序二维码，适用于需要的码数量较少的业务场景 |

### [#](#URL-Scheme) URL Scheme

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询scheme码](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/url-scheme/api_queryscheme) | /wxa/queryscheme | 该接口用于查询小程序 scheme 码，包括加密 scheme 和明文 scheme |
| [获取加密scheme码](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/url-scheme/api_generatescheme) | /wxa/generatescheme | 该接口用于获取小程序 scheme 码，适用于短信、邮件、外部网页、微信内等拉起小程序的业务场景 |
| [获取NFC的小程序scheme](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/url-scheme/api_generatenfcscheme) | /wxa/generatenfcscheme | 该接口用于获取用于 NFC 的小程序 scheme 码，适用于 NFC 拉起小程序的业务场景 |

### [#](#URL-Link) URL Link

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取加密URLLink](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/url-link/api_generateurllink) | /wxa/generate\_urllink | 获取小程序 URL Link，适用于短信、邮件、网页、微信内等拉起小程序的业务场景 |
| [查询加密URLLink](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/url-link/api_queryurllink) | /wxa/query\_urllink | 该接口用于查询小程序加密 url\_link 配置 |

### [#](#Short-Link) Short Link

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取ShortLink](https://developers.weixin.qq.com/miniprogram/dev/server/API/qrcode-link/short-link/api_generateshortlink) | /wxa/genwxashortlink | 获取小程序 Short Link，适用于微信内拉起小程序的业务场景 |

## [#](#小程序客服) 小程序客服

### [#](#客服消息) 客服消息

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取临时素材](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-mgnt/kf-message/api_getmedia) | /cgi-bin/media/get | 本接口用于获取临时素材（即下载临时的多媒体文件） |
| [客服输入状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-mgnt/kf-message/api_typing) | /cgi-bin/message/custom/business/typing | 本接口用于设置客服输入状态 |
| [新增临时素材](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-mgnt/kf-message/api_uploadtempmedia) | /cgi-bin/media/upload | 本接口用于上传临时多媒体文件 |
| [发送客服消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-mgnt/kf-message/api_sendcustommessage) | /cgi-bin/message/custom/send | 本接口用于发送多种类型的客服消息，主要应用在有人工消息处理环节的场景 |

## [#](#微信客服) 微信客服

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询绑定情况](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-work/api_getkfworkbound) | /customservice/work/get | 查询小程序的微信客服绑定情况 |
| [绑定微信客服](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-work/api_bindkfwork) | /customservice/work/bind | 为小程序绑定微信客服 |
| [解除绑定微信客服](https://developers.weixin.qq.com/miniprogram/dev/server/API/kf-work/api_unbindkfwork) | /customservice/work/unbind | 为小程序解除绑定微信客服 |

## [#](#消息相关) 消息相关

### [#](#动态消息) 动态消息

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [创建activity\_id](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/updatable-message/api_createactivityid) | /cgi-bin/message/wxopen/activityid/create | 该接口用于创建被分享动态消息或私密消息的 activity\_id |
| [修改动态消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/updatable-message/api_setupdatablemsg) | /cgi-bin/message/wxopen/updatablemsg/send | 该接口用于修改被分享的动态消息 |
| [修改小程序聊天工具的动态卡片消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/updatable-message/api_setchattoolmsg) | /cgi-bin/message/wxopen/chattoolmsg/send | 该接口用于修改被分享的小程序聊天工具的动态卡片消息 |

### [#](#订阅消息) 订阅消息

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [删除模板](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_delwxanewtemplate) | /wxaapi/newtmpl/deltemplate | 删除私有模板库中的模板 |
| [获取类目](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_getcategory) | /wxaapi/newtmpl/getcategory | 本接口用于获取小程序、公众号所属类目用于查询公共模板 |
| [获取模板中的关键词](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_getpubnewtemplatekeywords) | /wxaapi/newtmpl/getpubtemplatekeywords | 该接口用于获取模板标题下的关键词列表 |
| [获取类目下的公共模板](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_getpubnewtemplatetitles) | /wxaapi/newtmpl/getpubtemplatetitles | 该接口用于获取帐号所属类目下的公共模板，可从中选用模板使用 |
| [获取已有模板列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_getwxapubnewtemplate) | /wxaapi/newtmpl/gettemplate | 该接口用于获取当前帐号下的已有的模板列表 |
| [发送订阅消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_sendmessage) | /cgi-bin/message/subscribe/send | 该接口用于发送订阅消息 |
| [选用模板](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_addwxanewtemplate) | /wxaapi/newtmpl/addtemplate | 从公共模板库中选用模板到私有模板库 |
| [激活与更新服务卡片](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_setusernotify) | /wxa/set\_user\_notify | 激活与更新服务卡片 |
| [更新服务卡片扩展信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_setusernotifyext) | /wxa/set\_user\_notifyext | 更新服务卡片扩展信息 |
| [查询服务卡片状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/api_getusernotify) | /wxa/get\_user\_notify | 查询服务卡片状态 |

## [#](#用工关系) 用工关系

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [推送用工消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/laboruse/api_sendemployeerelationmsg) | /cgi-bin/message/wxopen/employeerelationmsg/send | 向已绑定用工关系的用户通过小程序商家助手发送模版消息 |
| [解绑用工关系](https://developers.weixin.qq.com/miniprogram/dev/server/API/laboruse/api_unbinduserb2cauthinfo) | /wxa/business/unbinduserb2cauthinfo | 批量解绑B2C模块已绑定的用工关系 |

## [#](#小程序安全) 小程序安全

### [#](#内容安全) 内容安全

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [文本内容安全识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/sec-center/sec-check/api_msgseccheck) | /wxa/msg\_sec\_check | 该接口用于检查一段文本是否含有违法违规内容 |
| [多媒体内容安全识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/sec-center/sec-check/api_mediacheckasync) | /wxa/media\_check\_async | 本接口用于异步校验图片/音频是否含有违法违规内容 |

### [#](#安全风控) 安全风控

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取用户安全等级](https://developers.weixin.qq.com/miniprogram/dev/server/API/sec-center/safety-control-capability/api_getuserriskrank) | /wxa/getuserriskrank | 该接口用于根据提交的用户信息数据获取用户的安全等级 risk\_rank（无需用户授权） |

## [#](#数据分析) 数据分析

### [#](#访问留存) 访问留存

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取用户访问小程序周留存](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-retain/api_getweeklyretain) | /datacube/getweanalysisappidweeklyretaininfo | 该接口用于获取用户访问小程序周留存 |
| [获取用户访问小程序月留存](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-retain/api_getmonthlyretain) | /datacube/getweanalysisappidmonthlyretaininfo | 该接口用于获取用户访问小程序月留存 |
| [获取用户访问小程序日留存](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-retain/api_getdailyretain) | /datacube/getweanalysisappiddailyretaininfo | 该接口用于获取用户访问小程序日留存 |

### [#](#访问趋势) 访问趋势

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取用户访问小程序数据月趋势](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-trend/api_getmonthlyvisittrend) | /datacube/getweanalysisappidmonthlyvisittrend | 该接口用于获取用户访问小程序数据月趋势(能查询到的最新数据为上一个自然月的数据) |
| [获取用户访问小程序数据日趋势](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-trend/api_getdailyvisittrend) | /datacube/getweanalysisappiddailyvisittrend | 该接口用于获取用户访问小程序数据日趋势 |
| [获取用户访问小程序数据周趋势](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/visit-trend/api_getweeklyvisittrend) | /datacube/getweanalysisappidweeklyvisittrend | 该接口用于获取用户访问小程序数据周趋势 |

### [#](#其他) 其他

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取用户访问小程序数据概况](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/others/api_getdailysummary) | /datacube/getweanalysisappiddailysummarytrend | 该接口用于获取用户访问小程序数据概况 |
| [获取访问页面数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/others/api_getvisitpage) | /datacube/getweanalysisappidvisitpage | 该接口用于访问页面 |
| [获取小程序用户画像分布](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/others/api_getuserportrait) | /datacube/getweanalysisappiduserportrait | 该接口用于获取小程序新增或活跃用户的画像分布数据 |
| [获取小程序性能数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/others/api_getperformancedata) | /wxa/business/performance/boot | 该接口用于获取小程序启动性能，运行性能等数据 |
| [获取用户小程序访问分布数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/data-analysis/others/api_getvisitdistribution) | /datacube/getweanalysisappidvisitdistribution | 该接口用于获取用户小程序访问分布数据 |

## [#](#硬件设备) 硬件设备

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [发送设备消息](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_sendhardwaredevicemessage) | /cgi-bin/message/device/subscribe/send | 通过该接口向用户发送设备消息 |
| [获取设备票据](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_getsnticket) | /wxa/getsnticket | 通过该接口可获取设备票据，5 分钟内有效 |
| [创建设备组](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_createiotgroupid) | /wxa/business/group/createid | 本接口用于创建设备组，便于用户一次性订阅多个设备 |
| [查询设备组信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_getiotgroupinfo) | /wxa/business/group/getinfo | 本接口用于查询设备组的信息 |
| [设备组添加设备](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_addiotgroupdevice) | /wxa/business/group/adddevice | 本接口用于为设备组添加设备 |
| [设备组删除设备](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_removeiotgroupdevice) | /wxa/business/group/removedevice | 本接口为设备组删除已添加的设备 |
| [查询license资源包列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_getlicensepkglist) | /wxa/business/license/getpkglist | 查询小程序已购买的 license 资源包列表信息 |
| [激活设备license](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_activelicensedevice) | /wxa/business/license/activedevice | 该接口用于批量绑定设备，并消耗相应的资源包中的激活码序号 |
| [查询设备激活详情](https://developers.weixin.qq.com/miniprogram/dev/server/API/hardware-device/api_getlicensedeviceinfo) | /wxa/business/license/getdeviceinfo | 该接口用于批量查询设备剩余有效期 |

## [#](#运维中心) 运维中心

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询域名配置](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getdomaininfo) | /wxa/getwxadevinfo | 该接口用于查询小程序域名配置信息 |
| [获取性能数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getperformance) | /wxaapi/log/get\_performance | 该接口用于获取性能数据 |
| [获取访问来源](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getscenelist) | /wxaapi/log/get\_scene | 该接口用于获取访问来源 |
| [获取客户端版本](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getversionlist) | /wxaapi/log/get\_client\_version | 该接口用于获取客户端版本 |
| [查询实时日志](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_realtimelogsearch) | /wxaapi/userlog/userlog\_search | 该接口用于查询实时日志 |
| [获取用户反馈列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getfeedback) | /wxaapi/feedback/list | 该接口用于获取用户反馈列表 |
| [获取mediaId图片](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getfeedbackmedia) | /cgi-bin/media/getfeedbackmedia | 该接口用于获取 mediaId 图片 |
| [查询js错误详情](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getjserrdetail) | /wxaapi/log/jserr\_detail | 该接口用于查询JS错误详情 |
| [查询错误列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getjserrlist) | /wxaapi/log/jserr\_list | 本接口用于查询错误列表 |
| [获取分阶段发布详情](https://developers.weixin.qq.com/miniprogram/dev/server/API/operation/api_getgrayreleaseplan) | /wxa/getgrayreleaseplan | 该接口用于查询当前分阶段发布详情 |

## [#](#插件管理) 插件管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [插件申请管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/plugin-management/api_managepluginapplication) | /wxa/devplugin | 该接口供插件开发者调用，用于获取当前所有插件使用方信息以及修改插件使用申请的状态 |
| [插件管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/plugin-management/api_manageplugin) | /wxa/plugin | 该接口用于管理插件，支持申请、查看、更新、删除插件等操作 |

## [#](#云开发) 云开发

### [#](#云函数) 云函数

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [触发云函数](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/functions/api_invokecloudfunction) | /tcb/invokecloudfunction | 通过本接口可以触发云函数 |
| [延时调用云函数](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/functions/api_adddelayedfunctiontask) | /tcb/adddelayedfunctiontask | 该接口用于延时调用云函数 |

### [#](#数据库) 数据库

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [数据库插入记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_adddatabaseitem) | /tcb/databaseadd | 通过本接口可以数据库插入记录 |
| [数据库聚合](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_aggregatedatabase) | /tcb/databaseaggregate | 通过本接口可以数据库聚合 |
| [新增集合](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_adddatabasecollection) | /tcb/databasecollectionadd | 通过本接口可以新增集合 |
| [删除集合](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_deletedatabasecollection) | /tcb/databasecollectiondelete | 通过本接口可以删除集合 |
| [获取集合信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_getdatabasecollection) | /tcb/databasecollectionget | 通过本接口可以获取特定云环境下集合信息 |
| [统计集合记录数](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_getdatabasecount) | /tcb/databasecount | 通过本接口可以统计集合记录数或统计查询语句对应的结果记录数 |
| [数据库删除记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_deletedatabaseitem) | /tcb/databasedelete | 通过本接口可以数据库删除记录 |
| [数据库导出](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_exportdatabaseitem) | /tcb/databasemigrateexport | 通过本接口可以进行数据库导出 |
| [数据库导入](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_importdatabaseitem) | /tcb/databasemigrateimport | 通过本接口可以进行数据库导入 |
| [数据库迁移状态查询](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_getdatabasemigratestatus) | /tcb/databasemigratequeryinfo | 通过本接口可以数据库迁移状态查询 |
| [数据库查询记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_getdatabaserecord) | /tcb/databasequery | 通过本接口可以数据库查询记录 |
| [数据库更新记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_updatedatabaserecord) | /tcb/databaseupdate | 通过本接口可以数据库更新记录 |
| [更新数据库索引](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/database/api_updatedatabaseindexs) | /tcb/updateindex | 通过本接口可以变更数据库索引 |

### [#](#存储) 存储

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取文件上传链接](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/storage/api_getuploadtcbfilelink) | /tcb/uploadfile | 通过本接口可以获取文件上传链接 |
| [获取文件下载链接](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/storage/api_getdownloadtcbfilelink) | /tcb/batchdownloadfile | 通过本接口可以获取文件下载链接 |
| [删除文件](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/storage/api_deletetcbcloudfile) | /tcb/batchdeletefile | 通过本接口可以删除文件 |

### [#](#其他-2) 其他

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [发送短信v2](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_newsendcloudbasesms) | /tcb/sendsmsv2 | 发送携带 URL Link 的短信 |
| [发送短信](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_sendcloudbasesms) | /tcb/sendsms | 发送支持打开云开发静态网站的短信，该 H5 可以打开小程序 |
| [创建发短信任务](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_createsendsmstask) | /tcb/createsendsmstask | 该接口用于创建发短信任务 |
| [云开发上报接口](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_cloudbasereportapi) | /tcb/cloudbasereport | 该接口为云开发通用上报接口 |
| [查询短信记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_describesmsrecords) | /tcb/describesmsrecords | 该接口用于查询 2 个月内的短信记录 |
| [描述扩展上传文件信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_describeextensionuploadinfo) | /tcb/describeextensionuploadinfo | 该接口用于描述扩展上传文件信息 |
| [获取云开发数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_getcloudbasestatistics) | /tcb/getstatistics | 该接口用于获取云开发数据 |
| [获取cloudID对应的数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_getopendata) | /wxa/getopendata | 该接口用于换取 cloudID 对应的开放数据 |
| [获取实时语音签名](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_getcloudbasevoipsign) | /wxa/getvoipsign | 该接口用于获取实时语音签名 |
| [获取腾讯云API调用凭证](https://developers.weixin.qq.com/miniprogram/dev/server/API/cloudbase/others/api_getcloudtoken) | /tcb/getqcloudtoken | 通过本接口可以获取腾讯云API调用凭证,腾讯云可用 API 概览 |

## [#](#物流助手) 物流助手

### [#](#小程序使用) 小程序使用

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [绑定/解绑物流账号](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_bindaccount) | /cgi-bin/express/business/account/bind | 该接口用于绑定、解绑物流账号 |
| [获取所有绑定的物流账号](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getallaccount) | /cgi-bin/express/business/account/getall | 该接口用于获取所有绑定的物流账号 |
| [获取支持的快递公司列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getalldelivery) | /cgi-bin/express/business/delivery/getall | 该接口用于获取支持的快递公司列表 |
| [取消运单](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_cancelorder) | /cgi-bin/express/business/order/cancel | 该接口用于取消运单 |
| [配置面单打印员](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_updateprinter) | /cgi-bin/express/business/printer/update | 该接口用于配置面单打印员，可以设置多个，若需要使用微信打单 PC 软件，才需要调用 |
| [获取电子面单余额](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getquota) | /cgi-bin/express/business/quota/get | 该接口用于获取电子面单余额 |
| [获取运单数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getorder) | /cgi-bin/express/business/order/get | 该接口用于获取运单数据 |
| [模拟更新订单状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_testupdateorder) | /cgi-bin/express/business/test\_update\_order | 该接口用于模拟快递公司更新订单状态, 该接口只能用户测试 |
| [获取打印员](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getprinter) | /cgi-bin/express/business/printer/getall | 该接口用于获取打印员 |
| [查询运单轨迹](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_getpath) | /cgi-bin/express/business/path/get | 该接口用于查询运单轨迹 |
| [批量获取运单数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_batchgetorder) | /cgi-bin/express/business/order/batchget | 该接口用于批量获取运单数据 |
| [生成运单](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-business/api_addorder) | /cgi-bin/express/business/order/add | 该接口用于生成运单 |

### [#](#运力方使用) 运力方使用

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [更新商户审核结果](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-provider/api_updatebusiness) | /cgi-bin/express/delivery/service/business/update | 该接口用于更新商户审核结果 |
| [更新运单轨迹](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-provider/api_updatepath) | /cgi-bin/express/delivery/path/update | 该接口用于更新运单轨迹 |
| [预览面单模板](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-provider/api_previewtemplate) | /cgi-bin/express/delivery/template/preview | 该接口用于预览面单模板 |
| [获取面单联系人信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/express/express-by-provider/api_getcontact) | /cgi-bin/express/delivery/contact/get | 该接口用于获取面单联系人信息 |

## [#](#即时配送) 即时配送

### [#](#小程序使用-2) 小程序使用

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取已支持的配送公司列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_getallimmedelivery) | /cgi-bin/express/local/business/delivery/getall | 该接口用于获取已支持的配送公司列表 |
| [预下配送单](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_preaddorder) | /cgi-bin/express/local/business/order/pre\_add | 使用场景描述 |
| [拉取已绑定账号](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_getbindaccount) | /cgi-bin/express/local/business/shop/get | 商家可通过本接口查询自己已经在小程序后台绑定的和配送公司签约的账号； 服务商可通过本接口查询代开发的小程序在小程序后台绑定的和配送公司签约的账号，为其完成后续的 |
| [预取消配送单](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_precancelorder) | /cgi-bin/express/local/business/order/precancel | 使用场景描述 |
| [申请开通即时配送](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_opendelivery) | /cgi-bin/express/local/business/open | 该接口用于第三方代商户发起开通即时配送权限 |
| [发起绑定请求](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_bindlocalaccount) | /cgi-bin/express/local/business/shop/add | 该接口用于第三方代商户发起绑定配送公司帐号的请求 |
| [重新下单](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_reorder) | /cgi-bin/express/local/business/order/readd | 在调用下配送单接口、订单被取消、过期或者投递异常的情况下，可调用此接口，重新下单，需要保持orderid一致 |
| [模拟更新配送单状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_realmockupdateorder) | /cgi-bin/express/local/business/realmock\_update\_order | 该接口用于模拟配送公司更新配送单状态，可进行测试账户下的单，将请求转发到运力测试环境 |
| [模拟配送公司更新配送单状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_mockupdateorder) | /cgi-bin/express/local/business/test\_update\_order | 该接口用于模拟配送公司更新配送单状态, 该接口只用于沙盒环境，即订单并没有真实流转到运力方. |
| [拉取配送单信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_getlocalorder) | /cgi-bin/express/local/business/order/get | 商家可使用本接口查询某一配送单的配送状态，便于商家掌握配送情况 |
| [异常件退回商家确认](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_abnormalconfirm) | /cgi-bin/express/local/business/order/confirm\_return | 该接口用于异常件退回商家后商家确认收货 |
| [取消配送单](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_cancellocalorder) | /cgi-bin/express/local/business/order/cancel | 该接口用于取消配送单 |
| [添加小费](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_addtips) | /cgi-bin/express/local/business/order/addtips | 该接口可以对待接单状态的订单增加小费 |
| [添加配送单](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-business/api_addlocalorder) | /cgi-bin/express/local/business/order/add | 该接口用于下配送单 |

### [#](#运力方使用-2) 运力方使用

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [更新配送单状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/immediate-delivery/deliver-by-provider/api_updateorder) | /cgi-bin/express/local/delivery/update\_order | 该接口用于配送公司更新配送单状态 |

## [#](#小程序交易管理服务) 小程序交易管理服务

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [品牌申请](https://developers.weixin.qq.com/miniprogram/dev/server/API/order_shipping/api_famousbrandapply) | /wxa/sec/famousbrand/apply | 本接口用于小程序品牌申请 |
| [小程序品牌申请状态查询](https://developers.weixin.qq.com/miniprogram/dev/server/API/order_shipping/api_getfamousbrandapplystatus) | /wxa/sec/famousbrand/get\_status | 本接口用于查询小程序品牌申请状态 |

## [#](#交易保障) 交易保障

### [#](#基础能力) 基础能力

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取小程序交易体验分违规记录](https://developers.weixin.qq.com/miniprogram/dev/server/API/transaction-guarantee/basic/api_getpenaltylist) | /wxaapi/wxamptrade/get\_penalty\_list | 获取小程序交易体验分违规记录 |
| [获取交易保障标状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/transaction-guarantee/basic/api_getguaranteestatus) | /wxaapi/wxamptrade/get\_guarantee\_status | 获取交易保障标状态 |

## [#](#短剧媒资管理) 短剧媒资管理

### [#](#媒资上传) 媒资上传

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [单个文件上传](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_singlefileupload) | /wxa/sec/vod/singlefileupload | 该接口用于上传媒体（和封面）文件，上传小文件（小于10MB）时使用 |
| [拉取上传](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_pullupload) | /wxa/sec/vod/pullupload | 该接口用于将一个网络上的视频拉取上传到平台 |
| [查询任务](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_gettask) | /wxa/sec/vod/gettask | 该接口用于查询拉取上传的任务状态 |
| [申请分片上传](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_applyupload) | /wxa/sec/vod/applyupload | 上传大文件时需使用分片上传方式，分为 3 个步骤： |
| [上传分片](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_uploadpart) | /wxa/sec/vod/uploadpart | 将文件的其中一个分片上传到平台，最多支持100个分片，每个分片大小为5MB，最后一个分片可以小于5MB |
| [确认上传](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_fileupload/api_commitupload) | /wxa/sec/vod/commitupload | 该接口用于完成整个分片上传流程，合并所有文件分片，确认媒体文件（和封面图片文件）上传到平台的结果，返回文件的 ID |

### [#](#媒资管理) 媒资管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取媒资列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_media/api_listmedia) | /wxa/sec/vod/listmedia | 该接口用于获取已上传到平台的媒资列表 |
| [获取媒资详细信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_media/api_getmedia) | /wxa/sec/vod/getmedia | 该接口用于获取已上传到平台的指定媒资信息，用于开发者后台管理使用 |
| [获取媒资播放链接](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_media/api_getmedialink) | /wxa/sec/vod/getmedialink | 该接口用于获取视频临时播放链接，用于给用户的播放使用 |
| [删除媒资](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/vod_media/api_deletemedia) | /wxa/sec/vod/deletemedia | 该接口用于删除指定媒资 |

### [#](#剧目提审) 剧目提审

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [剧目提审](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_auditdrama) | /wxa/sec/vod/auditdrama | 剧目提交审核 |
| [获取剧目列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_listdramas) | /wxa/sec/vod/listdramas | 该接口用于获取已提交的剧目列表 |
| [获取剧目信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_getdrama) | /wxa/sec/vod/getdrama | 该接口用于查询已提交的剧目 |
| [提交替换剧集审核](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_submitreplacemedias) | /wxa/sec/vod/submitreplacedramamedias | 该接口用于提交剧目替换剧集审核 |
| [替换审核通过的剧集](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_replacedramamedia) | /wxa/sec/vod/replacedramamedia | 该接口用于替换剧目审核通过的剧集 |
| [修改剧目基本信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_submitmodifydramabasicinforeq) | /wxa/sec/vod/modifydramabasicinfo | 该接口用于修改剧目基本信息 |
| [查询剧目审核信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/auditdrama/api_getdramalatestauditinfo) | /wxa/sec/vod/getdramalatestauditinfo | 该接口用于查询剧目最后一条审核信息 |

### [#](#数据统计) 数据统计

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询CDN用量数据](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/usagedata/api_getcdnusagedata) | /wxa/sec/vod/getcdnusagedata | 该接口用于查询点播 CDN 的流量数据 |
| [查询CDN日志下载链接列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/usagedata/api_getcdnlogs) | /wxa/sec/vod/getcdnlogs | 查询域名的 CDN 访问日志的下载链接 |
| [查询流量包详情](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/usagedata/api_listpackages) | /wxa/sec/vod/listpackages | 该接口用于查询流量包的使用详情 |

### [#](#剧目授权) 剧目授权

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [查询被授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizeapp/api_getauthorizedobjects) | /wxa/sec/vod/getauthorizedobjects | 该接口用于被授权方查询自己被授权的剧目授权信息，适用场景包括剧目授权和账号授权 |
| [增加剧目授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizedrama/api_authorizedrama) | /wxa/sec/vod/authorizedrama | 该接口用于授权方给被授权方授权一些剧目的播放权限 |
| [解除剧目授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizedrama/api_deauthorizedrama) | /wxa/sec/vod/deauthorizedrama | 该接口用于授权方解除被授权方一些剧目的播放授权 |
| [查询授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizedrama/api_getauthorizeobjects) | /wxa/sec/vod/getauthorizeobjects | 该接口用于授权方查询剧目授权信息 |

### [#](#账号授权) 账号授权

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [增加账号授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizeapp/api_authorizeapp) | /wxa/sec/vod/authorizeapp | 该接口用于授权方给被授权方授权所有剧目的播放权限 |
| [解除账号授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizeapp/api_deauthorizeapp) | /wxa/sec/vod/deauthorizeapp | 该接口用于授权方解除被授权方的播放授权 |
| [查询账号授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizeapp/api_getauthorizeapps) | /wxa/sec/vod/getauthorizeapps | 该接口用于授权方查询账号授权信息 |
| [查询被授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizeapp/api_getauthorizedobjects) | /wxa/sec/vod/getauthorizedobjects | 该接口用于被授权方查询自己被授权的剧目授权信息，适用场景包括剧目授权和账号授权 |

### [#](#版权授权) 版权授权

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [增加版权授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizecopyright/api_authorizecopyright) | /wxa/sec/vod/authorizecopyright | 该接口用于授权受版权保护的剧目 |
| [解除版权授权](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizecopyright/api_deauthorizecopyright) | /wxa/sec/vod/deauthorizecopyright | 该接口用于解除受版权保护的剧目的授权 |
| [查询版权授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizecopyright/api_getcopyrightauthorizationlist) | /wxa/sec/vod/getcopyrightauthorizationlist | 该接口用于授权方查询版权授权信息 |
| [查询被版权授权信息](https://developers.weixin.qq.com/miniprogram/dev/server/API/minidrama/authorizecopyright/api_getcopyrightauthorizedlist) | /wxa/sec/vod/getcopyrightauthorizedlist | 该接口用于被授权方查询自己被版权授权的信息 |

## [#](#附近小程序) 附近小程序

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [添加地点](https://developers.weixin.qq.com/miniprogram/dev/server/API/nearby-poi/api_addnearbypoi) | /wxa/addnearbypoi | 该接口用于添加附近小程序的地点 |
| [删除地点](https://developers.weixin.qq.com/miniprogram/dev/server/API/nearby-poi/api_deletenearbypoi) | /wxa/delnearbypoi | 该接口用于删除附近小程序的地点 |
| [查看地点](https://developers.weixin.qq.com/miniprogram/dev/server/API/nearby-poi/api_getnearbypoilist) | /wxa/getnearbypoilist | 该接口用于查看附近小程序的地点列表 |
| [设置展示状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/nearby-poi/api_setshowstatus) | /wxa/setnearbypoishowstatus | 该接口用于展示/取消展示附近小程序 |

## [#](#小程序直播) 小程序直播

### [#](#直播间管理) 直播间管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [创建直播间](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_createroom) | /wxaapi/broadcast/room/create | 调用此接口创建直播间，创建成功后将在直播间列表展示 |
| [获取直播间列表和回放](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_getliveinfo) | /wxa/business/getliveinfo | 该接口用于获取直播间列表及直播间信息 |
| [删除直播间](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_deleteroom) | /wxaapi/broadcast/room/deleteroom | 该接口用于删除直播间 |
| [导入商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_importgoods) | /wxaapi/broadcast/room/addgoods | 该接口用于往指定直播间导入商品 |
| [编辑直播间](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_editroom) | /wxaapi/broadcast/room/editroom | 该接口用于编辑直播间 |
| [获取直播间推流地址](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_getpushurl) | /wxaapi/broadcast/room/getpushurl | 该接口用于获取直播间推流地址 |
| [获取直播间分享二维码](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_getsharedcode) | /wxaapi/broadcast/room/getsharedcode | 该接口用于获取直播间分享二维码 |
| [获取主播副号](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_getsubanchor) | /wxaapi/broadcast/room/getsubanchor | 该接口用于获取主播副号 |
| [修改主播副号](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_modifysubanchor) | /wxaapi/broadcast/room/modifysubanchor | 该接口用于修改主播副号 |
| [删除主播副号](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_deletesubanchor) | /wxaapi/broadcast/room/deletesubanchor | 该接口用于删除主播副号 |
| [添加主播副号](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_addsubanchor) | /wxaapi/broadcast/room/addsubanchor | 该接口用于点击直播副号 |
| [删除直播间商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_deletedoods) | /wxaapi/broadcast/goods/deleteInRoom | 该接口用于删除直播间商品 |
| [推送商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_pushgoods) | /wxaapi/broadcast/goods/push | 该接口用于推送商品到直播间 |
| [上下架商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_salegoods) | /wxaapi/broadcast/goods/onsale | 该接口用于下架或者上架商品 |
| [直播间商品排序](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_sortgoods) | /wxaapi/broadcast/goods/sort | 该接口用于直播间商品排序 |
| [修改直播间小助手](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_modifyassistant) | /wxaapi/broadcast/room/modifyassistant | 该接口用于修改直播间小助手 |
| [查询直播间小助手](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_getassistantlist) | /wxaapi/broadcast/room/getassistantlist | 该接口用于查询直播间小助手 |
| [删除直播间小助手](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_removeassistant) | /wxaapi/broadcast/room/removeassistant | 该接口用于删除直播间小助手 |
| [添加管理直播间小助手](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_addveassistant) | /wxaapi/broadcast/room/addassistant | 该接口用于添加管理直播间小助手 |
| [禁言管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_updatecomment) | /wxaapi/broadcast/room/updatecomment | 该接口用于开启/关闭直播间全局禁言 |
| [官方收录管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_updatefeedpublic) | /wxaapi/broadcast/room/updatefeedpublic | 该接口用于开启/关闭直播间官方收录 |
| [客服功能管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_updatekf) | /wxaapi/broadcast/room/updatekf | 该接口用于开启/关闭客服功能 |
| [回放功能管理](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_updatereplay) | /wxaapi/broadcast/room/updatereplay | 该接口用于开启/关闭回放功能 |
| [下载商品讲解视频](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/studio-management/api_downloadgoodsvideo) | /wxaapi/broadcast/goods/getVideo | 该接口用于下载商品讲解视频 |

### [#](#商品管理) 商品管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [添加并提审商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_addgoods) | /wxaapi/broadcast/goods/add | 调用此接口上传并提审需要直播的商品信息，审核通过后商品录入【小程序直播】商品库 |
| [重新提交商品审核](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_resubmitaudit) | /wxaapi/broadcast/goods/audit | 调用此接口可以对已撤回提审的商品再次发起提审申请 |
| [获取商品的信息与审核状态](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_getgoodsauditinfo) | /wxa/business/getgoodswarehouse | 该接口用于获取商品的信息与审核状态 |
| [撤回商品审核](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_resetaudit) | /wxaapi/broadcast/goods/resetaudit | 该接口用于撤回商品审核，消耗的提审次数不返还 |
| [更新商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_updategoodsinfo) | /wxaapi/broadcast/goods/update | 调用此接口可以更新商品信息，审核通过的商品仅允许更新价格类型与价格，审核中的商品不允许更新，未审核的商品允许更新所有字段， 只传入需要更新的字段 |
| [获取商品列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_getgoodsinfo) | /wxaapi/broadcast/goods/getapproved | 该接口用户获取不同审核状态的商品信息 |
| [删除商品](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/commodity-management/api_deletegoodsinfo) | /wxaapi/broadcast/goods/delete | 调用此接口，可删除【小程序直播】商品库中的商品，删除后直播间上架的该商品也将被同步删除，不可恢复； |

### [#](#成员管理) 成员管理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [设置成员角色](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/role-management/api_getrolelistdw) | /wxaapi/broadcast/role/addrole | 调用此接口设置小程序直播成员的管理员、运营者和主播角色 |
| [移除成员角色](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/role-management/api_deleterole) | /wxaapi/broadcast/role/deleterole | 调用此接口可移除小程序直播成员的管理员、运营者和主播角色 |
| [查询成员列表](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/role-management/api_getrolelist) | /wxaapi/broadcast/role/getrolelist | 该接口用于查询小程序直播成员列表 |

### [#](#长期订阅) 长期订阅

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [发送直播开始事件](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/subscribe-management/api_pushmessage) | /wxa/business/push\_message | 该接口用于向长期订阅用户群发直播间开始事件 |
| [获取长期订阅用户](https://developers.weixin.qq.com/miniprogram/dev/server/API/livebroadcast/subscribe-management/api_getfollowers) | /wxa/business/get\_wxa\_followers | 该接口用于获取长期订阅用户列表 |

## [#](#图像处理与文字识别) 图像处理与文字识别

### [#](#图像处理) 图像处理

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [图片智能裁剪](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/img/api_imgaicrop) | /cv/img/aicrop | 本接口用于对图片主体区域进行智能识别和裁剪 |
| [二维码/条码识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/img/api_imgqrcode) | /cv/img/qrcode | 识别图片中的二维码、条码、DataMatrix和PDF417 |
| [图片高清化](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/img/api_imgsuperresolution) | /cv/img/superresolution | 该接口用于将图片高清化，由于系统维护原因，已下架，如有需要使用，可前往微信开放社区发帖/联系微信服务市场客服 |

### [#](#OCR) OCR

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [通用印刷体识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_commocr) | /cv/ocr/comm | 本接口用于识别通用印刷体 |
| [行驶证识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_drivingocr) | /cv/ocr/driving | 提供机动车行驶证信息OCR识别 |
| [银行卡识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_bankcardocr) | /cv/ocr/bankcard | 本接口提供银行卡卡面信息OCR识别 |
| [营业执照识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_bizlicenseocr) | /cv/ocr/bizlicense | 本接口提供营业执照 OCR 识别能力 |
| [驾驶证识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_drivinglicenseocr) | /cv/ocr/drivinglicense | 本接口用于驾驶证识别 |
| [身份证识别](https://developers.weixin.qq.com/miniprogram/dev/server/API/img-ocr/ocr/api_idcardocr) | /cv/ocr/idcard | 本接口提供身份证正反面OCR识别功能 |

## [#](#微信红包封面) 微信红包封面

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [获取微信红包封面](https://developers.weixin.qq.com/miniprogram/dev/server/API/red-packet-cover/api_getredpacketcoverurl) | /redpacketcover/wxapp/cover\_url/get\_by\_token | 本接口用于获得指定用户可以领取的红包封面链接 |

## [#](#微信服务市场) 微信服务市场

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [调用服务市场接口](https://developers.weixin.qq.com/miniprogram/dev/server/API/wx-service-market/api_invokeservice) | /wxa/servicemarket | 该接口用于调用服务平台提供的api服务 |

## [#](#生物认证) 生物认证

| 接口名称 | 请求路径 | 描述 |
| --- | --- | --- |
| [生物认证秘钥签名验证](https://developers.weixin.qq.com/miniprogram/dev/server/API/soter/api_verifysignature) | /cgi-bin/soter/verify\_signature | 该接口用于SOTER 生物认证秘钥签名验证 |
