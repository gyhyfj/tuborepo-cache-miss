export default defineEventHandler((event) => {
  const eventStream = createEventStream(event)
  const charArr = text.split('')
  const interval = setInterval(async () => {
    if (charArr.length) {
      await eventStream.push(JSON.stringify(charArr.shift())) // 这里需要做转义, 以处理\n的问题
    } else {
      clearInterval(interval)
    }
  }, 50)
  eventStream.onClosed(async () => {
    clearInterval(interval)
    await eventStream.close()
  })
  return eventStream.send()
})

const text = `
横空出世，莽昆仑，阅尽人间春色。
飞起玉龙三百万，搅得周天寒彻。
夏日消溶，江河横溢，人或为鱼鳖。
千秋功罪，谁人曾与评说？
而今我谓昆仑：不要这高，不要这多雪。
安得倚天抽宝剑，把汝裁为三截？
一截遗欧，一截赠美，一截还东国。
太平世界，环球同此凉热。
`
