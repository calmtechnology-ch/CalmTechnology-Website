---
title: "Why Did I Create VoiceKit?"
description: "A look at the origins of VoiceKit, an open-source library designed to integrate voice interactions and AI services into the M5Stack CoreS3 platform."
date: 2026-12-04
lang: "en"
translationId: "why-voicekit"
category: "VoiceKit"
tags: ["voicekit", "architecture", "esp32-s3", "audio", "m5stack"]
image: "/images/articles/why-voicekit.webp"
imageAlt: "Pourquoi avoir créé VoiceKit ?"
draft: false
---

## Why develop another library when solutions already exist?

My initial goal was not to create another ESP32 library. I wanted to experiment with a different way of interacting with embedded systems: using voice to access information, converse with artificial intelligence, and control hardware functions.

The M5Stack CoreS3 is an interesting platform for these experiments. It combines an ESP32-S3, microphones, a speaker, and a touchscreen in a compact device.

But having the necessary hardware is not enough. Audio capture, playback, network communication, and artificial intelligence still need to work together.

## The real challenge: integration

Audio libraries, speech recognition tools, and examples of connections to AI services already exist. I was not trying to replace them.

The challenge I encountered was bringing these elements together into a coherent embedded application. A demonstration that can speak a sentence is not yet an application capable of handling a conversation, an interruption, or a lost Wi-Fi connection.

During my experiments, I worked on audio response endings, recording validation, touch interactions, and network reconnection. These problems recur across applications.

VoiceKit grew out of this observation: why rebuild these mechanisms every time I want to experiment with a new voice application?

## A library rather than a single voice assistant

VoiceKit is a C++17 library for the M5Stack CoreS3. It provides a common interface for using Google Gemini Live and OpenAI Realtime, managing audio exchanges, and building voice interactions.

I wanted to separate the underlying technical mechanisms from the specific purpose of each application. An environmental monitoring station, a voice journal, and a conversational assistant serve different purposes, but they can share part of their audio and network infrastructure.

The examples and applications in the repository illustrate this approach, from text-to-speech to real-time conversations.

## Voice should remain under the user's control

A voice interface does not automatically become natural simply because it uses artificial intelligence. Users also need to understand when the device is listening, when it is responding, and how to interrupt an interaction.

VoiceKit offers a two-click push-to-talk interaction: the first click starts listening, and the second ends the recording. Local validation can reject silence, while a STOP command allows the user to interrupt the response.

This approach is not entirely hands-free. It prioritizes explicit interaction. Local wake-word detection is another avenue, which remains experimental in VoiceKit.

## Cloud AI, local device logic

VoiceKit uses remote AI services for advanced conversations. This provides language capabilities that the microcontroller itself does not offer.

However, this architecture requires an Internet connection and API keys, creates a dependency on service providers, and may incur usage costs. The transmission of voice data must also be taken into account.

Not everything needs to be delegated to a remote model. VoiceKit includes a local tool registry that enables deterministic actions on the device. Hardware logic can therefore remain local when the application allows it.

The goal is to combine these two approaches rather than treat them as opposing alternatives.

## From a prototype to a reusable system

Developing VoiceKit also led me to place greater importance on testing with real hardware. A successful compilation does not guarantee that microphones, speakers, touch controls, and network connections will work correctly together.

The library now includes native tests, procedures for compiling examples, and hardware validation documentation. These help detect regressions as the project evolves.

VoiceKit still has limitations: the CoreS3 is its only officially supported platform, cloud conversations require network connectivity, and some features remain experimental.

## Why share VoiceKit as open source?

VoiceKit is first and foremost the result of experimentation. Making it available allows other developers to examine how it works, reproduce the examples, adapt the library, and understand the technical choices behind its design.

The project is released under the MIT license, with separate terms for certain third-party components.

I do not claim to offer a universal solution for embedded voice interfaces. I want a reusable foundation for exploring new applications and sharing what I learn while developing them.

For me, the value of embedded artificial intelligence is not limited to the ability to converse with a device. It also lies in the new forms of interaction that voice makes possible with everyday objects.

## Source code and documentation

- [VoiceKit on GitHub](https://github.com/calmtechnology-ch/VoiceKit)

*This article describes the project's motivations and design choices. It is not an installation tutorial.*
