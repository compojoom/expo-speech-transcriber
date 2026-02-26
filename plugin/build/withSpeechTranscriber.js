"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_plugins_1 = require("expo/config-plugins");
const SPEECH_RECOGNITION_USAGE = 'Allow $(PRODUCT_NAME) to use speech recognition to transcribe audio';
const MICROPHONE_USAGE = 'Allow $(PRODUCT_NAME) to access your microphone';
const withSpeechTranscriber = (config, { speechRecognitionPermission, microphonePermission } = {}) => {
    config = config_plugins_1.IOSConfig.Permissions.createPermissionsPlugin({
        NSSpeechRecognitionUsageDescription: SPEECH_RECOGNITION_USAGE,
        NSMicrophoneUsageDescription: MICROPHONE_USAGE,
    })(config, {
        NSSpeechRecognitionUsageDescription: speechRecognitionPermission,
        NSMicrophoneUsageDescription: microphonePermission,
    });
    if (microphonePermission !== false) {
        config = config_plugins_1.AndroidConfig.Permissions.withPermissions(config, [
            'android.permission.RECORD_AUDIO',
        ]);
    }
    return config;
};
exports.default = withSpeechTranscriber;
