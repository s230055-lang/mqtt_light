// 請按照您的設備信息，修改以下内容：
// 
// 1. Wi-Fi的SSID及密碼，需要使用2.4G頻段的Wi-Fi
// 2. OneNet產品的產品ID，填入"產品ID"
// 3. OneNet設備的設備名稱，填入"設備ID"
// 4. OneNet設備的設備金鑰，填入"鑒權密碼"
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
    CMHK.mqtt_master_setup(
    "iot_optout_nomap",
    "WOM4ever!",
    "l5f6q22fcy",
    "test",
    "VXNQckhqR3RaSm13TUN0eVFXMGFqeXhnNFkxTnlyV0E=",
    true
    )
    CMHK.mqtt_check_info()
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
    CMHK.mqtt_check_info()
    CMHK.mqtt_wifi_conn(5)
    CMHK.mqtt_onenet_conn(5)
    basic.showIcon(IconNames.Yes)
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    basic.showIcon(IconNames.Sword)
})
let light2 = 0
basic.showIcon(IconNames.Happy)
basic.pause(100)
serial.redirect(
SerialPin.P12,
SerialPin.P8,
BaudRate.BaudRate9600
)
// 設定每10秒更新
loops.everyInterval(10000, function () {
    basic.showIcon(IconNames.House)
    basic.pause(1000)
    light2 = pins.analogReadPin(AnalogReadWritePin.P1)
    basic.pause(5000)
    CMHK.mqtt_send_data("light", light2)
    basic.showIcon(IconNames.Duck)
})
