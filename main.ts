function schritt_vorwärts () {
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, gescwindigkeit)
    basic.pause(2400)
    maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
}
let gescwindigkeit = 0
maqueenPlusV2.I2CInit()
gescwindigkeit = 40
schritt_vorwärts()
schritt_vorwärts()
basic.forever(function () {
	
})
