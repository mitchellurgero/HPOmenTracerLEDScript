# HP Omen RGB Configuration Documentation

## Buffer Structure

The buffer uses 0-based indexing and consists of 58 bytes (57 data bytes + 1 report ID byte).

### Core Settings

#### LED Effect Type (buffer[3])
Controls the animation/lighting mode:
- `0x01` - **Static**: Solid color, no animation
- `0x06` - **Breathing**: Fading in and out effect
- `0x07` - **Color Cycle**: Cycling through different colors
- `0x08` - **Blinking**: On/off blinking effect

**Example:**
```javascript
buffer[3] = 0x06;  // Set to breathing mode
```

#### LED Module Selection (buffer[54])
Specifies which LED component to control:
- `0x00` - **CPU Cooler**
- `0x01` - **Front LEDs**
- `0x02` - **Inside LED Bar**

**Example:**
```javascript
buffer[54] = 0x01;  // Control front LEDs
```

### Color Configuration

#### Static/Custom Colors (buffer[8-10])
Used when LED effect type is set to Static (0x01) or custom modes:
**Color Values**: RGB values range from 0x00 (0) to 0xFF (255)
- `buffer[8]` - **Red** value (0x00-0xFF)
- `buffer[9]` - **Green** value (0x00-0xFF)
- `buffer[10]` - **Blue** value (0x00-0xFF)

**Example:**
```javascript
// Set bright red color for static mode
buffer[3] = 0x01;   // Static mode
buffer[8] = 0xFF;   // Red: 255
buffer[9] = 0x00;   // Green: 0
buffer[10] = 0x00;  // Blue: 0
```

#### Light Bar Colors (buffer[11-13])
Controls the light bar RGB values:
**Color Values**: RGB values range from 0x00 (0) to 0xFF (255)
- `buffer[11]` - **Red** value
- `buffer[12]` - **Green** value
- `buffer[13]` - **Blue** value

#### CPU Cooler Colors (buffer[17-19])
Controls the CPU cooler RGB values:
**Color Values**: RGB values range from 0x00 (0) to 0xFF (255)
- `buffer[17]` - **Red** value
- `buffer[18]` - **Green** value
- `buffer[19]` - **Blue** value

#### Unknown LED Component (buffer[14-16])
Controls an unidentified LED component:
**Color Values**: RGB values range from 0x00 (0) to 0xFF (255)
- `buffer[14]` - **Red** value
- `buffer[15]` - **Green** value
- `buffer[16]` - **Blue** value

### Brightness Control (buffer[48])
Controls the overall LED brightness:
- `0x00` - **0%** (Off)
- `0x19` - **25%** brightness
- `0x32` - **50%** brightness
- `0x4b` - **75%** brightness
- `0x64` - **100%** brightness (Maximum)

**Example:**
```javascript
buffer[48] = 0x4b;  // Set to 75% brightness
```

### Theme Selection (buffer[56])
Predefined color themes:
- `0x01` - **Galaxy** theme
- `0x02` - **Volcano** theme
- `0x03` - **Jungle** theme
- `0x04` - **Ocean** theme

**Example:**
```javascript
buffer[56] = 0x02;  // Set to Volcano theme
```

### Animation Speed (buffer[57])
Controls the speed of animated effects:
- `0x01` - **Slow** animation
- `0x02` - **Medium** animation
- `0x03` - **Fast** animation

**Example:**
```javascript
buffer[57] = 0x03;  // Set to fast animation speed
```

### Custom Color Settings (buffer[4-5])
Used for custom color configurations:
- `buffer[4]` - **Custom Color Count** (leave at 0x01 for most cases)
- `buffer[5]` - **Custom Color Number** (leave at 0x01 for most cases)

## Example Use Cases

### 1. Static Blue Light on CPU Cooler
```javascript
buffer[3] = 0x01;   // Static mode
buffer[54] = 0x00;  // CPU Cooler
buffer[17] = 0x00;  // Red: 0
buffer[18] = 0x00;  // Green: 0
buffer[19] = 0xFF;  // Blue: 255 (bright blue)
buffer[48] = 0x64;  // 100% brightness
```

### 2. Breathing Effect on Front LEDs with Purple Color
```javascript
buffer[3] = 0x06;   // Breathing mode
buffer[54] = 0x01;  // Front LEDs
buffer[8] = 0x80;   // Red: 128
buffer[9] = 0x00;   // Green: 0
buffer[10] = 0xFF;  // Blue: 255 (purple)
buffer[48] = 0x32;  // 50% brightness
buffer[57] = 0x02;  // Medium speed
```

### 3. Fast Color Cycle on LED Bar
```javascript
buffer[3] = 0x07;   // Color cycle mode
buffer[54] = 0x02;  // Inside LED Bar
buffer[48] = 0x4b;  // 75% brightness
buffer[57] = 0x03;  // Fast speed
```

### 4. Ocean Theme with Slow Animation
```javascript
buffer[56] = 0x04;  // Ocean theme
buffer[57] = 0x01;  // Slow speed
buffer[48] = 0x64;  // 100% brightness
```

## Testing Your Configuration

After modifying the buffer values, run the script to test your configuration:

```bash
node hpomenrgb.js
```