<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { tick } from 'svelte';
    import type { ModelSelectorOption, ModelSelectorProps } from '.';
    import { setModelSelectorContext } from './context.svelte';
    import Content from './model-selector-content.svelte';
    import Trigger from './model-selector-trigger.svelte';
    import { listProviders, matchesModel, resolveEffort } from './models';

    let {
        models,
        value = $bindable(),
        onValueChange,
        effort = $bindable(),
        onEffortChange,
        favorites = $bindable([]),
        onFavoritesChange,
        open = $bindable(false),
        onOpenChange,
        placement = 'bottom-start',
        children
    }: ModelSelectorProps = $props();

    const uid = $props.id();
    const id = `model-selector-${uid}`;
    const optionSelector = '[role="option"]:not([aria-disabled="true"])';

    let query = $state('');
    let provider = $state<string>();
    let activeValue = $state<string>();
    let list = $state<HTMLElement>();
    let keyboard = $state(false);

    const selected = $derived(find(value));
    const results = $derived(
        models.filter((model) => {
            return (!provider || model.provider === provider) && matchesModel(model, query);
        })
    );
    const active = $derived(
        results.find((model) => {
            return model.value === activeValue;
        })
    );

    function find(target: string | undefined) {
        return models.find((model) => {
            return model.value === target;
        });
    }

    function optionId(target: string) {
        const index = models.findIndex((model) => {
            return model.value === target;
        });

        return `${id}-option-${index}`;
    }

    function options() {
        return Array.from(list?.querySelectorAll<HTMLElement>(optionSelector) ?? []);
    }

    function reveal(option: HTMLElement) {
        if (list && option === options()[0]) {
            list.scrollTop = 0;
            return;
        }
        option.scrollIntoView?.({
            block: 'nearest'
        });
    }

    function moveTo(index: number) {
        const available = options();
        const option = available.at(index % Math.max(available.length, 1));

        if (!option) {
            return;
        }

        keyboard = true;
        activeValue = option.dataset.value;
        reveal(option);
    }

    function move(step: number) {
        const available = options();
        const current = available.findIndex((option) => {
            return option.dataset.value === activeValue;
        });

        if (current === -1) {
            moveTo(step > 0 ? 0 : -1);
            return;
        }

        moveTo((current + step + available.length) % available.length);
    }

    async function resetActive() {
        await tick();

        const available = options();
        const current = available.find((option) => {
            return option.dataset.value === value;
        });
        const next = query.trim() ? available[0] : (current ?? available[0]);

        activeValue = next?.dataset.value;
        if (next) {
            reveal(next);
        }
    }

    function setEffort(model: ModelSelectorOption, next: string) {
        setValue(model.value);
        if (next !== effort) {
            effort = next;
            onEffortChange?.(next);
        }
    }

    function setValue(next: string) {
        if (next === value) {
            return;
        }

        value = next;
        onValueChange?.(next);
    }

    function select(next: string) {
        const model = find(next);

        if (!model || model.disabled) {
            return;
        }

        const level = resolveEffort(model, effort);

        if (level) {
            setEffort(model, level.value);
        } else {
            setValue(next);
        }
        open = false;
    }

    function toggleFavorite(target: string) {
        favorites = favorites.includes(target)
            ? favorites.filter((favorite) => {
                  return favorite !== target;
              })
            : [...favorites, target];
        onFavoritesChange?.(favorites);
    }

    function handleOpenChange(next: boolean) {
        if (next) {
            query = '';
            provider = undefined;
            keyboard = false;
        }
        onOpenChange?.(next);
    }

    setModelSelectorContext({
        id,
        get models() {
            return models;
        },
        get results() {
            return results;
        },
        get providers() {
            return listProviders(models);
        },
        get favorites() {
            return favorites;
        },
        get selected() {
            return selected;
        },
        get active() {
            return active;
        },
        get query() {
            return query;
        },
        set query(next: string) {
            query = next;
            resetActive();
        },
        get provider() {
            return provider;
        },
        set provider(next: string | undefined) {
            provider = next;
            resetActive();
        },
        get list() {
            return list;
        },
        set list(next: HTMLElement | undefined) {
            list = next;
            if (next) {
                resetActive();
            }
        },
        get keyboard() {
            return keyboard;
        },
        set keyboard(next: boolean) {
            keyboard = next;
        },
        optionId,
        activate(next) {
            activeValue = next;
        },
        move,
        moveTo,
        select,
        selectActive() {
            if (active) {
                select(active.value);
            }
        },
        effortFor(model) {
            return resolveEffort(model, effort);
        },
        setEffort,
        toggleFavorite,
        close() {
            open = false;
        }
    });
</script>

<Popover.Root bind:open onOpenChange={handleOpenChange} {placement}>
    {#if children}
        {@render children()}
    {:else}
        <Trigger />
        <Content />
    {/if}
</Popover.Root>
