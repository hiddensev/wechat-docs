---
source: https://developers.weixin.qq.com/miniprogram/dev/server/API/mp-message-management/subscribe-message/
title: "# 消息相关-订阅消息 接口列表"
---
# [#](#消息相关-订阅消息-接口列表) 消息相关-订阅消息 接口列表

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
