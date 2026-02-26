import { ConfigPlugin } from 'expo/config-plugins';
declare const withSpeechTranscriber: ConfigPlugin<{
    speechRecognitionPermission?: string | false;
    microphonePermission?: string | false;
} | void>;
export default withSpeechTranscriber;
