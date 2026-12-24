# DroidGuardian — installer and site

**Language:** [English](README.md) | [Português (Brasil)](README.pt-BR.md)

Site: https://renatotuller.github.io/droidguardian-releases/

DroidGuardian inspects an Android phone from the computer over a USB cable and points to risk indications in apps, permissions, and settings. An optional app, Companion, can be installed on the phone. The analysis is read-only, does not use root, and does not replace antivirus software. Unavailable data does not mean the phone is safe.

> This repository contains **only the Windows installer** and usage notes.
> It does **not** include the program source code.

| | |
|---|---|
| **Computer program** | DroidGuardian for Windows |
| **Phone app** | Companion, optional |
| **Analysis** | USB cable and USB debugging |
| **Companion** | Android 8 or later |
| **Languages** | Português, English, Español, Français, 中文 |
| **Price** | Free for personal use |

## Download

Download the latest installer from **[Releases](https://github.com/renatotuller/droidguardian-releases/releases/latest)**.

Current version: **0.4.14**.

## Installation

1. Download `DroidGuardian-0.4.14-setup.exe`.
2. Open the file and finish the installation. The program creates shortcuts and registers the uninstall entry.
3. On the phone, turn on USB debugging and connect the cable.
4. On the Connect phone screen, refresh the list and select the authorized device.
5. Companion is optional. Install, update, or remove it only from the Connect phone screen, with confirmation.

## Screens

The site screenshots show the Windows program and the Android Companion. Network name and IP addresses are hidden.

## What the program does

- Lists apps, permissions, install source, and sensitive settings.
- Inspects APKs on the computer and compares hashes with a local indicator list.
- Shows processes, memory, and connections while the phone is authorized on the cable.
- On the Network page, compares the computer and phone Wi-Fi. Unavailable data does not confirm that the networks are the same or that the device is safe.
- Exports HTML and PDF reports. Analysis data stays on this computer.
- Exchanges files with other devices that use DroidGuardian on the same Wi-Fi network, after pairing and acceptance of the batch. The copy goes over an encrypted channel.

## What the program does not do

- It does not use root, exploits, or bootloader unlock.
- It does not capture messages, the screen, credentials, or typed text.
- It does not install or remove apps without your confirmation.
- It does not send the analysis contents to an external service.
- It does not treat unavailable data as safe.
- It does not replace antivirus software and does not remove apps on its own.

## Use and responsibility

- Free installer for personal use on devices you own or that you are authorized to inspect.
- The software is provided as is, without warranties.
- An indication deserves review. It is not proof of compromise.

Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [renatotuller.com](https://renatotuller.com)
