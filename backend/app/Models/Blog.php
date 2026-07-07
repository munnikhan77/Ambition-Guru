<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Plank\Mediable\Mediable;

class Blog extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($blog) {
            $blog->slug = Str::slug($blog->title);
        });

        static::updating(function ($blog) {
            $blog->slug = Str::slug($blog->title);
        });
    }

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
                'name' => 'title',
                'label' => 'Title',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'short_description',
                'label' => 'Short Description',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'read_time',
                'label' => 'Read Time',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'align' => 'left',
                'type' => 'boolean',
                'sortable' => false,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name' => 'title',
                'label' => 'Title',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'read_time',
                'label' => 'Read Time (minutes)',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
            ],
            [
                'name' => 'short_description',
                'label' => 'Short Description',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'tags',
                'label' => 'Tags',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-12',
                ],
            ],
            [
                'name' => 'upload',
                'label' => 'Image',
                'type' => 'upload',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'type' => 'editor',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'type' => 'switch',
                'true_value' => 1,
                'false_value' => 0,
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules'      => [
                    'boolean',
                    'required' => true,
                ],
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
                'name' => 'Search',
                'column' => 'title',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => 'Search',
                'wrapper' => [
                    'class' => 'col-3',
                ],
            ],
        ];
    }

    protected $fillable = [
        'title',
        'slug',
        'short_description',
        'description',
        'tags',
        'read_time',
        'extra',
        'status',
    ];

    protected $casts = [
        'extra' => 'array',
        'tags' => 'array',
        'status' => 'boolean',
    ];

    public function scopeActiveBlogs($query)
    {
        return $query->where('status', 1);
    }
}
