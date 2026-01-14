---
source: https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.html
title: "# MediaContainer"
---
# [#](#MediaContainer) MediaContainer

> 基础库 2.9.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

可通过 [wx.createMediaContainer](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/wx.createMediaContainer.html) 创建。

[MediaContainer](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.html) 音视频处理容器，可以进行音频混音等操作

## [#](#方法) 方法

### [#](#MediaContainer-extractDataSource-Object-object) [MediaContainer.extractDataSource(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.extractDataSource.html)

将传入的视频源分离轨道。不会自动将轨道添加到待合成的容器里。

### [#](#MediaContainer-addTrack-MediaTrack-track) [MediaContainer.addTrack(MediaTrack track)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.addTrack.html)

将音频或视频轨道添加到容器

### [#](#MediaContainer-removeTrack-MediaTrack-track) [MediaContainer.removeTrack(MediaTrack track)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.removeTrack.html)

将音频或视频轨道从容器中移除

### [#](#MediaContainer-export) [MediaContainer.export()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.export.html)

将容器内的轨道合并并导出视频文件

### [#](#MediaContainer-destroy) [MediaContainer.destroy()](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-processing/MediaContainer.destroy.html)

将容器销毁，释放资源
