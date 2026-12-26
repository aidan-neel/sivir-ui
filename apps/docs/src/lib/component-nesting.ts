import type { ComponentSlug } from './component-anatomy';

/** Part names without their namespace, nested the way they compose. */
export interface PartNesting {
    [part: string]: PartNesting;
}

export const componentNesting: Partial<Record<ComponentSlug, PartNesting>> = {
    accordion: { Root: { Item: { Trigger: {}, Content: {} } } },
    alert: { Root: { Title: {}, Description: {} } },
    'alert-dialog': {
        Root: {
            Trigger: {},
            Content: {
                Header: { Title: {}, Description: {} },
                Footer: { Exit: {}, Confirm: {} }
            }
        }
    },
    attachment: {
        Root: {
            List: {
                Item: { Preview: {}, Name: {}, Status: {}, Retry: {}, Remove: {} },
                Drop: {}
            },
            Trigger: {}
        }
    },
    avatar: { Root: { Image: {}, Fallback: {} } },
    breadcrumb: { Root: { Item: {}, Separator: {} } },
    card: {
        Root: {
            Header: { Title: {}, Description: {} },
            Content: {},
            Footer: {}
        }
    },
    chart: {
        Root: {
            Header: { Title: {}, Value: {} },
            Legend: { LegendItem: { Key: {} } },
            Canvas: {
                Grid: {},
                XAxis: {},
                YAxis: {},
                ReferenceLine: {},
                Area: {},
                Line: {},
                Bar: {},
                Pie: {},
                Crosshair: {},
                Marker: {},
                Tooltip: { TooltipLabel: {}, TooltipItem: {} },
                Empty: {},
                Table: {}
            }
        }
    },
    'code-block': {
        Root: {
            Header: { List: { Trigger: {} }, Actions: { Copy: {} } },
            Content: {}
        }
    },
    collapsible: { Root: { Trigger: {}, Content: {} } },
    'color-picker': { Root: { Trigger: {}, Content: {} } },
    combobox: { Root: { Trigger: {}, Content: { Results: { Label: {}, Item: {} } } } },
    command: {
        Root: {
            Trigger: {},
            Content: {
                Header: {},
                Search: {},
                Results: { Group: { Item: {} }, Separator: {} },
                Footer: {}
            }
        }
    },
    composer: {
        Root: {
            Shelf: { ShelfHeader: {}, ShelfItem: {} },
            Menu: { MenuItem: {} },
            Card: {
                Input: {},
                Toolbar: { Actions: {}, Submit: {} },
                Voice: { VoiceCancel: {}, VoiceWave: {}, VoiceTime: {}, VoiceFinish: {} }
            },
            Footer: {
                Context: {
                    ContextTrigger: {},
                    ContextContent: {
                        ContextTotal: {},
                        ContextBar: {},
                        ContextLegend: {},
                        ContextStatus: {},
                        ContextCompact: {}
                    }
                }
            }
        }
    },
    'context-menu': {
        Root: {
            Trigger: {},
            Content: {
                Item: {},
                CheckboxItem: {},
                Separator: {},
                Sub: { SubTrigger: {}, SubContent: {} }
            }
        }
    },
    conversation: { Root: { Rail: {}, Content: { Empty: {} }, ScrollButton: {} } },
    'dropdown-menu': {
        Root: {
            Trigger: {},
            Content: {
                Label: {},
                Item: {},
                CheckboxItem: {},
                RadioGroup: { RadioItem: {} },
                Separator: {},
                Sub: { SubTrigger: {}, SubContent: {} }
            }
        }
    },
    'file-diff': {
        Root: {
            TopBar: { Filename: {}, PlusMinus: {} },
            Content: { Row: { LineNumber: {} } }
        }
    },
    'fullscreen-nav': { Root: { Trigger: {}, Content: { Close: {}, Group: { Link: {} } } } },
    gauge: { Root: { Track: {}, Indicator: {}, Value: {} } },
    'hover-card': { Root: { Trigger: {}, Content: { Title: {}, Description: {} } } },
    message: { Root: { Icon: {}, Content: {}, Editor: {}, Signature: { Actions: {} } } },
    'model-selector': {
        Root: {
            Trigger: { Value: {} },
            Content: {
                Panel: {
                    Search: {},
                    Providers: {},
                    List: { Group: { Item: {} }, Empty: {} }
                },
                Detail: { Title: { Favorite: {} }, Facts: {}, Effort: {} }
            }
        }
    },
    modal: {
        Root: {
            Trigger: {},
            Content: {
                Header: { Title: {}, Description: {} },
                Body: {},
                Footer: { Close: {}, Confirm: {} }
            }
        }
    },
    'navigation-menu': {
        Root: {
            List: {
                Item: {
                    Trigger: {},
                    Content: { Link: { LinkTitle: {}, LinkDescription: {} } }
                }
            },
            Viewport: {}
        }
    },
    popover: { Root: { Trigger: {}, Content: { Title: {} } } },
    question: {
        Root: {
            Content: {
                Title: {},
                Description: {},
                Options: { Option: {}, Other: {} },
                Input: {}
            },
            Progress: {},
            Error: {},
            Actions: { Cancel: {}, Submit: {} }
        },
        Answers: {}
    },
    'radio-group': { Root: { Item: {} } },
    reasoning: { Root: { Trigger: { Orb: {} }, Content: { Steps: { Step: {} } } } },
    select: { Root: { Trigger: { Value: {} }, Content: { Label: {}, Item: {} } } },
    sheet: {
        Root: {
            Trigger: {},
            Content: {
                Header: { Title: {}, Description: {} },
                Footer: { Close: {} }
            }
        }
    },
    sidebar: {
        Root: {
            Panel: {
                Header: {},
                Content: {
                    Group: {
                        GroupLabel: {},
                        GroupContent: {
                            Menu: {
                                Item: {
                                    ItemButton: { ItemLabel: {} },
                                    ItemBadge: {},
                                    ItemAction: {}
                                }
                            }
                        }
                    }
                },
                Footer: {}
            },
            Inset: { Trigger: {} }
        }
    },
    slider: { Root: { Range: {}, Thumb: {}, Label: {}, Value: {} } },
    source: {
        Root: {
            Claim: {},
            Icon: {},
            Content: { Pager: {}, Item: { Label: {}, Title: {}, Quote: {}, Description: {} } }
        }
    },
    tabs: { Root: { List: { Trigger: {} }, Content: {} } },
    'tag-input': { Root: { List: { Tag: {} }, Input: {} } },
    'toggle-group': { Root: { Item: {} } },
    tool: {
        Root: {
            Strip: { Call: {}, Actions: {}, Time: {} },
            Detail: { Input: {}, Output: {} }
        }
    },
    tooltip: { Root: { Trigger: {}, Content: {} } }
};
