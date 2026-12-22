# Bluetooth

This page describes the procedure to download MakeCode program to the EV3 brick over Bluetooth.

## Supported browsers

Bluetooth download uses the **Web Serial API**, which is built into modern Chromium-based browsers:

- Chrome desktop, version 77 and higher, Windows 10 or Mac OS.
- **Microsoft Edge** (version 89 or higher) — Windows, macOS
- **Opera**, **Brave**, and other Chromium-based browsers

#### ~ indice
Web Serial is enabled by default in all modern Chromium browsers. No flags or configuration changes in `chrome://flags` are needed!
#### ~

#### Feedback
### Why Web Serial instead of Web Bluetooth?
The LEGO MINDSTORMS EV3 brick hardware only supports **Bluetooth Classic 2.1 + EDR (Serial Port Profile / SPP)** and does not support Bluetooth Low Energy (BLE / Bluetooth Smart).

Support for Bluetooth download relies on [Web Serial](https://wicg.github.io/serial/), an experimental browser feature. Web Serial is a work [in progress](https://www.chromestatus.com/feature/6577673212002304); it may change or be removed in future versions without notice.
#### ~

## Step 1: Turn on and pair your EV3

Before downloading over Bluetooth, your computer and EV3 brick must be paired:

1. click on **Download** to start a file download as usual
2. Select **Bluetooth**, press the **Enter** (center) button, and ensure:
   - Click on the **Bluetooth** button to enable the mode.
   - **Visibility** is checked (enabled).
3. On your computer, open Bluetooth settings:
   - **Windows 11 / 10:** Go to **Settings > Bluetooth & devices > Add device > Bluetooth**.
   - **macOS:** Go to **System Settings > Bluetooth**.
4. Select your EV3 brick from the list (default name is usually **EV3**).
5. When the EV3 screen displays **Connect?**, select the checkmark (`✓`) with the center button.
6. When prompted, enter the passkey (default is **1234**) on the EV3 brick and confirm it on your computer to finish pairing.

## Step 2: Download your program in BrickCode

1. In BrickCode, click the **Download** button.
2. click on **Download** again to download over bluetooth.
3. Unfortunately, the browser dialog does not make it easy to select which serial port is the brick.
   - Select the serial port matching your EV3 brick.
   - Click **Connect**.
4. The program compiles and transfers wirelessly to the brick, launching automatically once the upload finishes.

## Choosing the correct serial port

When the browser port picker appears, select the outgoing Bluetooth serial port assigned to your EV3:

### Windows
- If your EV3 name is shown (e.g., `EV3 - Serial Port`), select it.
- If your EV3 name is not shown and multiple `Standard Serial over Bluetooth` ports appear, select the **Outgoing** port assigned to your EV3.
- **How to find your Outgoing COM port:**
  1. Open Windows **Settings**.
  2. Navigate to **Bluetooth & devices > Devices > More Bluetooth settings**.
  3. Switch to the **COM Ports** tab.
  4. Look for the row with Direction **Outgoing** assigned to your EV3 name. That COM port number (e.g., `COM3` or `COM7`) is the one to select in your browser!

### macOS
- In the browser port picker, select the port matching `cu.BRICKNAME-SerialPort` (for example, `/dev/cu.EV3-SerialPort`).

## Download speed and performance

- **Wireless transfer speed:** Around **30–40 KB/s**.
- A typical 100 KB program takes approximately **2.5–3.5 seconds** to download.
- While Bluetooth is slower than the direct USB cable connection (~130–230 KB/s), it offers full wireless convenience for testing robots on the field without plugging and unplugging cables.

## Known issues

### EV3 is not responding or connection failed
- **Close conflicting applications:** Only one application can access the Bluetooth serial port at a time. Make sure official LEGO software (**EV3 Lab**, **EV3 Classroom**) and any other open **BrickCode tabs** are completely closed.
- **Exit on-brick apps:** If built-in apps such as **Port View** or **Motor Control** are open on the EV3 screen, press the **Back** button on the brick to return to the main menu before downloading.
- **make sure the EV3 brick is not running a program**

### Could not open Bluetooth connection / Port open failed
- ![A screenshot of the flags page in chrome](/static/bluetooth/experimental.png)
  - Make sure your computer is listed in the connections.
  - If the computer is not listed, or if the EV3 asks **Connect?**, the pairing was lost. pair your EV3 brick with your computer over Bluetooth.
- **Reset radio channel:** Turn Bluetooth off and on again in the EV3 brick settings, or toggle Bluetooth in your computer's settings to reset the radio channel, then click **Retry**.
- **Verify COM port:** On Windows, double-check that you selected the **Outgoing** port, not the incoming port or a port from another robot.

### Custom folder upload
- In BrickCode, you can specify a custom destination folder on the EV3 brick under **Project Settings**. Both USB and Bluetooth uploads will automatically use this destination directory.
