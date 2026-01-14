---
source: https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.html
title: "# VideoContext"
---
# [#](#VideoContext) VideoContext

> 相关文档: [video 组件](https://developers.weixin.qq.com/miniprogram/dev/component/video.html)

VideoContext 实例，可通过 [wx.createVideoContext](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/wx.createVideoContext.html) 获取。

[VideoContext](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.html) 通过 `id` 跟一个 [video](https://developers.weixin.qq.com/miniprogram/dev/component/video.html) 组件绑定，操作对应的 [video](https://developers.weixin.qq.com/miniprogram/dev/component/video.html) 组件。

## [#](#方法) 方法

### [#](#VideoContext-play) [VideoContext.play()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.play.html)

播放视频

### [#](#VideoContext-pause) [VideoContext.pause()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.pause.html)

暂停视频

### [#](#VideoContext-stop) [VideoContext.stop()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.stop.html)

停止视频

### [#](#VideoContext-seek-number-position) [VideoContext.seek(number position)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.seek.html)

跳转到指定位置

### [#](#VideoContext-sendDanmu-Object-data) [VideoContext.sendDanmu(Object data)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.sendDanmu.html)

发送弹幕

### [#](#VideoContext-playbackRate-number-rate) [VideoContext.playbackRate(number rate)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.playbackRate.html)

设置倍速播放

### [#](#VideoContext-requestFullScreen-Object-object) [VideoContext.requestFullScreen(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.requestFullScreen.html)

进入全屏。若有自定义内容需在全屏时展示，需将内容节点放置到 video 节点内。

### [#](#VideoContext-exitFullScreen) [VideoContext.exitFullScreen()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.exitFullScreen.html)

退出全屏

### [#](#VideoContext-showStatusBar) [VideoContext.showStatusBar()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.showStatusBar.html)

显示状态栏，仅在iOS全屏下有效

### [#](#VideoContext-hideStatusBar) [VideoContext.hideStatusBar()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.hideStatusBar.html)

隐藏状态栏，仅在iOS全屏下有效

### [#](#VideoContext-exitPictureInPicture) [VideoContext.exitPictureInPicture()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.exitPictureInPicture.html)

退出小窗，该方法可在任意页面调用

### [#](#VideoContext-requestBackgroundPlayback) [VideoContext.requestBackgroundPlayback()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.requestBackgroundPlayback.html)

进入后台音频播放模式。

### [#](#VideoContext-exitBackgroundPlayback) [VideoContext.exitBackgroundPlayback()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.exitBackgroundPlayback.html)

退出后台音频播放模式。

### [#](#VideoContext-startCasting) [VideoContext.startCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.startCasting.html)

开始投屏, 拉起半屏搜索设备。仅支持在 tap 事件回调内调用。

### [#](#VideoContext-switchCasting) [VideoContext.switchCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.switchCasting.html)

切换投屏设备。仅支持在 tap 事件回调内调用。

### [#](#VideoContext-reconnectCasting) [VideoContext.reconnectCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.reconnectCasting.html)

重连投屏设备。仅支持在 tap 事件回调内调用。

### [#](#VideoContext-exitCasting) [VideoContext.exitCasting()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video/VideoContext.exitCasting.html)

退出投屏。仅支持在 tap 事件回调内调用。

## [#](#示例代码) 示例代码

[在开发者工具中预览效果](https://developers.weixin.qq.com/s/X5V6Xmmk6xYB "在开发者工具中预览效果")

```html
<view class="section tc">
  <video id="myVideo" src="http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400" enable-danmu danmu-btn controls></video>
  <view class="btn-area">
    <input bindblur="bindInputBlur"/>
    <button bindtap="bindSendDanmu">发送弹幕</button>
  </view>
</view>

```

```js
function getRandomColor () {
  let rgb = []
  for (let i = 0 ; i < 3; ++i) {
    let color = Math.floor(Math.random() * 256).toString(16)
    color = color.length == 1 ? '0' + color : color
    rgb.push(color)
  }
  return '#' + rgb.join('')
}

Page({
  onReady (res) {
    this.videoContext = wx.createVideoContext('myVideo')
  },
  inputValue: '',
  bindInputBlur (e) {
    this.inputValue = e.detail.value
  },
  bindSendDanmu () {
    this.videoContext.sendDanmu({
      text: this.inputValue,
      color: getRandomColor()
    })
  }
})

```
