const sayHi = require('./index.js')

test("Says 'Hello Mike' when 'Mike' is passed", () => {
   expect(sayHi('Mike')).toBe('Hello Mike')
})

test("Says 'Hello Ada' when 'Ada' is passed", () => {
   expect(sayHi('Ada')).toBe('Hello Ada')
})
