const multiply=require('./multiply')

test('two positive number 2 into 3 equals 6',()=>{
    expect(multiply(2,3)).toBe(6)
})

test('positive and negetive num  number 2 into -3 equals -6',()=>{
    expect(multiply(2,(-3))).toBe(-6)
})


test('two negetive num  number -2 into -3 equals -6',()=>{
    expect(multiply(-2,(-3))).toBe(6)
})

test('multiply by zero 2 into 0 equals 0',()=>{
    expect(multiply(2,0)).toBe(0)
})
