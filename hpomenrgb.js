const HID = require('node-hid');

function sampleHandler(data) {
    console.log("Raw data: " + data.toString('hex'));
}

const VID = 0x103c;
const PID = 0x84fd;

const devices = HID.devices();
const targetDevice = devices.find(device => 
    device.vendorId === VID && device.productId === PID
);

if (!targetDevice) {
    console.error('Device not found');
    process.exit(1);
}

console.log('Found device:', targetDevice);

const device = new HID.HID(targetDevice.path);

device.on('data', sampleHandler);
device.on('error', (err) => {
    console.error('HID Error:', err);
});

console.log('Device opened successfully');

const buffer = new Array(58).fill(0x00);

buffer[0] = 0x00;  // Data 0 - Report ID , Always 00
buffer[1] = 0x00;  // data 1 - ******Not sure what it is, does not see to have an impact
buffer[2] = 0x12;  // data 2 - ******Not Tested
buffer[3] = 0x01;  // data 3 - Change LED rotation type - Breathing (0x06), Color Cycle (0x07), Blinking (0x08), Static (0x01) etc
buffer[4] = 0x01;  // data 4 - Custom Color Count - only used for custom colors leave at 0x01
buffer[5] = 0x01;  // data 5 -  Custom Color Number - only used for custom colors leave at 0x01
buffer[8] = 0x00;  // data 8 - Only for static and custom color - Red Value in hex, Leave at 0x00 for other modes
buffer[9] = 0x00;  // data 9 - Only for static and custom color - Green Value in hex, Leave at 0x00 for other modes
buffer[10] = 0x00; // data 10 - Only for static and custom color - Blue Value in hex, Leave at 0x00 for other modes
buffer[11] = 0x00; // data 11 - Light Bar Red Value in hex, Leave at 0x00 for other modes
buffer[12] = 0x00; // data 12 - Light Bar Green Value in hex, Leave at 0x00 for other modes
buffer[13] = 0x00; // data 13 - Light Bar Blue Value in hex, Leave at 0x00 for other modes
buffer[14] = 0x00; // data 14 - Unknown Red Value in hex, Leave at 0x00 for other modes
buffer[15] = 0x00; // data 15 - Unknown Green Value in hex, Leave at 0x00 for other modes
buffer[16] = 0x00; // data 16 - Unknown Blue Value in hex, Leave at 0x00 for other modes
buffer[17] = 0x00; // data 17 - CPU Cooler Red Value in hex, Leave at 0x00 for other modes
buffer[18] = 0x00; // data 18 - CPU Cooler Green Value in hex, Leave at 0x00 for other modes
buffer[19] = 0x00; // data 19 - CPU Cooler Blue Value in hex, Leave at 0x00 for other modes
buffer[48] = 0x00; // data 49 - Changes Brightness 25% (0x19), 50% (0x32), 75% (0x4b), 100% (0x64)
buffer[49] = 0x0a; // data 50 - 0x0a or 0x04 for system vitals, constantly changing stuff - leave at 0x0a
buffer[54] = 0x02; // data 54 - LED Module ID - CPU Cooler is 0x00, Front is 0x01, Inside LED Bar is 0x02
buffer[55] = 0x01; // data 55 - *****Not Tested
buffer[56] = 0x01; // data 56 - Changes the Theme - Galaxy (0x01), Volcano (0x02), Jungle (0x03), Ocean (0x04)  etc.
buffer[57] = 0x02; // data 57 - Changes the speed Slow (0x01), Medium (0x02), Fast (0x03)

console.log("Buffer: " + buffer.map(n => '0x' + n.toString(16).padStart(2, '0')).join(' '));

try {
    device.write(buffer);
    console.log('Data sent successfully');
} catch (err) {
    console.error('Error sending data:', err);
}

function cleanupAndExit() {
    try {
        device.removeAllListeners('data');
        device.removeAllListeners('error');
        device.close();
        console.log('Device closed successfully');
    } catch (err) {
        console.error('Error during cleanup:', err);
    }
    process.exit(0);
}

process.on('SIGINT', cleanupAndExit);
process.on('SIGTERM', cleanupAndExit);
process.on('exit', cleanupAndExit);

setTimeout(() => {
    cleanupAndExit();
}, 1000);
