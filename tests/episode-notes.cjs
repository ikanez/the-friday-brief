// Run with node tests/episode-notes.cjs. No browser or dependencies required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const read = name => fs.readFileSync(path.join(__dirname, '..', 'dist', name), 'utf8')
const context = vm.createContext({
  document: {querySelector: () => ({addEventListener(){}}), addEventListener(){}}
})
for (const [,file] of read('index.html').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)) {
  const src = read(file).replace(/\brender\(\)\s*$/, '')
  vm.runInContext(src, context, {filename:file})
}
const {episodes, chapterLessons, episodeNotes, run} =
  vm.runInContext('({episodes, chapterLessons, episodeNotes, run})', context)
const examples = new Set()
assert.equal(episodeNotes.length, episodes.length)
for (let i=0; i<episodes.length; i++) {
  // Reopening another episode from the career path must use the viewed episode.
  run.i = (i+1) % episodes.length
  const tools = context.episode(i, []).tools
  const refs = chapterLessons[i].refs
  const keys = [...new Set([...tools, ...refs])]
  assert.deepEqual(Object.keys(episodeNotes[i]).sort(), keys.sort())
  const article = context.lessonArticle(i)
  const coaching = context.lesson(i, tools)
  const journal = context.lessonText(i)
  for (const key of keys) {
    const {title,body,url} = context.toolNote(i,key)
    assert.ok(title && url.startsWith('https://'))
    assert.doesNotMatch(body.join(' '), /\b(?:episode|chapter)\s+\d+|undefined/i)
    for (const paragraph of body) {
      assert.ok(paragraph.trim() && journal.includes(paragraph))
      if (refs.includes(key)) assert.ok(article.includes(contextEscape(paragraph)))
      if (tools.includes(key)) assert.ok(coaching.includes(contextEscape(paragraph)))
    }
    assert.ok(!examples.has(body[2]), 'Reused example in '+episodes[i][0])
    examples.add(body[2])
  }
}
function contextEscape(t) {
  return vm.runInContext('esc', context)(t)
}
const hiring = context.toolNote(4,'safe').body.join(' ')
assert.match(hiring,/tax calculation/)
assert.doesNotMatch(hiring,/Daniel|scan report|Iman/)
assert.match(context.toolNote(1,'safe').body.join(' '), /scans/)
assert.match(context.toolNote(8,'safe').body.join(' '), /Daniel/)
console.log(episodes.length+' episodes, '+examples.size+' distinct tool notes passed')
