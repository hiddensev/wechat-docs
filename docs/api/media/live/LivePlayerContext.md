---
source: https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.html
title: "# LivePlayerContext"
---
# [#](#LivePlayerContext) LivePlayerContext

> 相关文档: [live-player 组件](https://developers.weixin.qq.com/miniprogram/dev/component/live-player.html)

`LivePlayerContext` 实例，可通过 [wx.createLivePlayerContext](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/wx.createLivePlayerContext.html) 获取。

[LivePlayerContext](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.html) 通过 `id` 跟一个 [live-player](https://developers.weixin.qq.com/miniprogram/dev/component/live-player.html) 组件绑定，操作对应的 [live-player](https://developers.weixin.qq.com/miniprogram/dev/component/live-player.html) 组件。

## [#](#方法) 方法

### [#](#LivePlayerContext-play) [LivePlayerContext.play()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.play.html)

播放

### [#](#LivePlayerContext-stop) [LivePlayerContext.stop()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.stop.html)

停止

### [#](#LivePlayerContext-mute) [LivePlayerContext.mute()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.mute.html)

静音

### [#](#LivePlayerContext-pause) [LivePlayerContext.pause()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.pause.html)

暂停

### [#](#LivePlayerContext-resume) [LivePlayerContext.resume()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.resume.html)

恢复

### [#](#LivePlayerContext-requestFullScreen-Object-object) [LivePlayerContext.requestFullScreen(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.requestFullScreen.html)

进入全屏

### [#](#LivePlayerContext-exitFullScreen) [LivePlayerContext.exitFullScreen()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.exitFullScreen.html)

退出全屏

### [#](#LivePlayerContext-exitPictureInPicture) [LivePlayerContext.exitPictureInPicture()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.exitPictureInPicture.html)

退出小窗，该方法可在任意页面调用

### [#](#LivePlayerContext-snapshot-Object-object) [LivePlayerContext.snapshot(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.snapshot.html)

截图

### [#](#LivePlayerContext-requestBackgroundPlayback) [LivePlayerContext.requestBackgroundPlayback()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.requestBackgroundPlayback.html)

进入后台音频播放模式。

### [#](#LivePlayerContext-exitBackgroundPlayback) [LivePlayerContext.exitBackgroundPlayback()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.exitBackgroundPlayback.html)

退出后台音频播放模式。

### [#](#LivePlayerContext-startCasting) [LivePlayerContext.startCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.startCasting.html)

开始投屏, 拉起半屏搜索设备。仅支持在 tap 事件回调内调用。

### [#](#LivePlayerContext-switchCasting) [LivePlayerContext.switchCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.switchCasting.html)

切换投屏设备。仅支持在 tap 事件回调内调用。

### [#](#LivePlayerContext-reconnectCasting) [LivePlayerContext.reconnectCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.reconnectCasting.html)

重连投屏设备。仅支持在 tap 事件回调内调用。

### [#](#LivePlayerContext-exitCasting) [LivePlayerContext.exitCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/live/LivePlayerContext.exitCasting.html)

退出投屏。仅支持在 tap 事件回调内调用。

## [#](#示例代码) 示例代码

[在开发者工具中预览效果](https://developers.weixin.qq.com/s/UzWEzmm763Y4 "在开发者工具中预览效果")
