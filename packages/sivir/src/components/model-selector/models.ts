import type { ModelSelectorEffort, ModelSelectorGroup, ModelSelectorOption } from '.';

type GroupOptions = {
    models: ModelSelectorOption[];
    favorites: string[];
    provider: string | undefined;
    favoritesLabel: string;
};

function compact(text: string) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}

export function matchesModel(model: ModelSelectorOption, query: string) {
    const terms = query.split(/\s+/).map(compact).filter(Boolean);
    const haystack = compact([model.name, model.provider, ...(model.keywords ?? [])].join(' '));

    return terms.every((term) => {
        return haystack.includes(term);
    });
}

export function listProviders(models: ModelSelectorOption[]) {
    return [
        ...new Set(
            models.map((model) => {
                return model.provider;
            })
        )
    ];
}

/** Puts favorites first, in a group of their own unless the list shows a single provider. */
export function groupModels({ models, favorites, provider, favoritesLabel }: GroupOptions) {
    const favored = models.filter((model) => {
        return favorites.includes(model.value);
    });

    if (provider) {
        const others = models.filter((model) => {
            return !favorites.includes(model.value);
        });

        return models.length > 0
            ? [
                  {
                      label: provider,
                      favorites: false,
                      models: [...favored, ...others]
                  }
              ]
            : [];
    }

    const groups: ModelSelectorGroup[] = [
        {
            label: favoritesLabel,
            favorites: true,
            models: favored
        }
    ];

    for (const label of listProviders(models)) {
        groups.push({
            label,
            favorites: false,
            models: models.filter((model) => {
                return model.provider === label && !favorites.includes(model.value);
            })
        });
    }

    return groups.filter((group) => {
        return group.models.length > 0;
    });
}

export function resolveEffort(
    model: ModelSelectorOption | undefined,
    effort: string | undefined
): ModelSelectorEffort | undefined {
    const efforts = model?.efforts ?? [];
    const current = efforts.find((candidate) => {
        return candidate.value === effort;
    });

    return current ?? efforts[Math.floor((efforts.length - 1) / 2)];
}
