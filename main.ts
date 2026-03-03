let Fahrenheit = 0
let celsius = 0
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    Fahrenheit = celsius * (9 / (5 + 32))
    basic.showNumber(Fahrenheit)
})
basic.forever(function () {
    celsius = input.temperature()
    basic.showNumber(celsius)
    if (celsius > 30) {
        basic.showIcon(IconNames.No)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
