<script lang="ts">
    import Mic from '@lucide/svelte/icons/mic';
    import { Button } from '@sivir-ui/svelte/components/button';
    import type { ComposerVoiceStatus } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import { onMount } from 'svelte';

    type SpeechResults = ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
    type Recognition = {
        continuous: boolean;
        interimResults: boolean;
        onresult: (event: { results: SpeechResults }) => void;
        onerror: (event: { error: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
        abort: () => void;
    };
    type RecognitionConstructor = new () => Recognition;

    let value = $state('');
    let status = $state<ComposerVoiceStatus>('idle');
    let level = $state(0);
    let interim = $state('');
    let error = $state('');
    let draft = '';
    let session = 0;
    let recognition: Recognition | undefined;
    let stream: MediaStream | undefined;
    let audio: AudioContext | undefined;
    let frame = 0;

    function release() {
        cancelAnimationFrame(frame);
        stream?.getTracks().forEach((track) => {
            track.stop();
        });
        void audio?.close();
        stream = undefined;
        audio = undefined;
        level = 0;
    }

    function fail(message: string) {
        session += 1;
        recognition?.abort();
        release();
        interim = '';
        error = message;
        status = 'error';
    }

    function measure(source: MediaStream) {
        audio = new AudioContext();
        const analyser = audio.createAnalyser();
        const samples = new Float32Array(analyser.fftSize);

        audio.createMediaStreamSource(source).connect(analyser);

        function read() {
            analyser.getFloatTimeDomainData(samples);
            const energy = samples.reduce((sum, sample) => {
                return sum + sample * sample;
            }, 0);
            level = Math.min(Math.sqrt(energy / samples.length) * 6, 1);
            frame = requestAnimationFrame(read);
        }
        read();
    }

    async function start() {
        const scope = window as unknown as Record<string, RecognitionConstructor | undefined>;
        const Speech = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;

        session += 1;
        const current = session;

        draft = value.trimEnd();
        status = 'starting';
        if (!Speech || !navigator.mediaDevices) {
            fail('This browser cannot turn speech into text.');
            return;
        }

        try {
            const opened = await navigator.mediaDevices.getUserMedia({ audio: true });

            if (current !== session) {
                opened.getTracks().forEach((track) => {
                    track.stop();
                });
                return;
            }
            stream = opened;
        } catch {
            if (current === session) {
                fail('Allow the microphone to dictate.');
            }
            return;
        }

        measure(stream);
        recognition = new Speech();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = ({ results }) => {
            if (current !== session) {
                return;
            }
            const heard = Array.from(results);
            const join = (final: boolean) => {
                return heard
                    .filter((result) => {
                        return result.isFinal === final;
                    })
                    .map((result) => {
                        return result[0].transcript.trim();
                    })
                    .join(' ');
            };
            value = [draft, join(true)].filter(Boolean).join(' ');
            interim = join(false);
        };
        recognition.onerror = (event) => {
            if (current === session && event.error !== 'no-speech') {
                fail('The speech service did not answer.');
            }
        };
        recognition.onend = () => {
            if (current === session) {
                release();
                value = [value, interim].filter(Boolean).join(' ');
                interim = '';
                status = 'idle';
            }
        };
        recognition.start();
        status = 'listening';
    }

    function finish() {
        status = 'finishing';
        recognition?.stop();
    }

    function cancel() {
        session += 1;
        recognition?.abort();
        release();
        value = draft;
        interim = '';
        status = 'idle';
    }

    onMount(() => {
        return () => {
            session += 1;
            recognition?.abort();
            release();
        };
    });
</script>

<Composer.Root
    bind:value
    onSubmit={() => {
        value = '';
    }}
>
    <Composer.Card>
        <Composer.Input aria-label="Dictated prompt" placeholder="Type or dictate" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Button
                variant="ghost"
                size="icon"
                aria-label="Dictate"
                onclick={start}
                class="text-foreground-muted hover:text-foreground"
            >
                <Mic size={17} aria-hidden="true" />
            </Button>
            <Composer.Submit />
        </Composer.Toolbar>
        <Composer.Voice
            {status}
            {level}
            {interim}
            {error}
            onFinish={finish}
            onCancel={cancel}
            onRetry={start}
        />
    </Composer.Card>
</Composer.Root>
