<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;

class Setting extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    public static function getColumns(): array
    {
        return [
            [
                'name' => 'sn',
                'label' => 'SN',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'label',
                'label' => 'Label',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'key',
                'label' => 'Key',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'group_name',
                'label' => 'Group',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'type',
                'label' => 'Type',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'value',
                'label' => 'Value',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'sort_order',
                'label' => 'Order',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name' => 'label',
                'label' => 'Label',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'key',
                'label' => 'Key (unique)',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'group_name',
                'label' => 'Group Name',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'type',
                'label' => 'Type',
                'type' => 'select',
                'options' => [
                    ['label' => 'Category', 'value' => 'category'],
                    ['label' => 'Text', 'value' => 'text'],
                    ['label' => 'Textarea', 'value' => 'textarea'],
                    ['label' => 'Image', 'value' => 'image'],
                    ['label' => 'Boolean', 'value' => 'boolean'],
                ],
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'parent_id',
                'label' => 'Parent Category',
                'type' => 'select',
                'api' => '/api/settings?type=category', // adjust to your options endpoint
                'option_label' => 'label',
                'option_value' => 'id',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => false],
            ],
            [
                'name' => 'value',
                'label' => 'Value',
                'type' => 'textarea',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => false],
            ],
            [
                'name' => 'sort_order',
                'label' => 'Sort Order',
                'type' => 'number',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => false],
            ],
        ];
    }

    public static function getTableMetas(): array
    {
        return [
            'add_button' => true,
            'refresh_button' => true,
            'export_button' => true,
            'filter_button' => true,
        ];
    }

    public static function getFilters(): array
    {
        return [
            [
                'name' => 'group_name',
                'column' => 'group_name',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => 'Group',
                'wrapper' => ['class' => 'col-3'],
            ],
            [
                'name' => 'key',
                'column' => 'key',
                'type' => 'text',
                'relation' => 'like',
                'dense' => true,
                'label' => 'Key',
                'wrapper' => ['class' => 'col-3'],
            ],
            [
                'name' => 'type',
                'column' => 'type',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => 'Type',
                'wrapper' => ['class' => 'col-3'],
            ],
        ];
    }

    protected $fillable = [
        'parent_id',
        'group_name',
        'key',
        'value',
        'label',
        'type',
        'options',
        'sort_order',
        'extra',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'options'    => 'array',
        'extra'      => 'array',
        'sort_order' => 'integer',
    ];

    protected $appends = ['media_path'];

    public function getMediaPathAttribute()
    {
        if ($this->type === 'image') {
            $media = $this->firstMedia('image');
            return $media ? $media->getUrl() : null;
        }
        return null;
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Setting::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Setting::class, 'parent_id')->orderBy('sort_order');
    }

    public function childrenRecursive(): HasMany
    {
        return $this->children()->with('childrenRecursive');
    }
}