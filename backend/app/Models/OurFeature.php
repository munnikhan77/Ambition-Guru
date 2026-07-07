<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;

class  OurFeature extends Model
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
                'name' => 'title',
                'label' => 'Title',
                'align' => 'left',
                'field' => 'title',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'align' => 'left',
                'field' => 'description',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'align' => 'left',
                'field' => 'status',
                'type' => 'switch',
                'true_value' => 1,
                'false_value' => 0,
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
                'name' => 'description',
                'label' => 'Description',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'upload',
                'label' => 'Upload',
                'type' => 'upload',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name'       => 'status',
                'label'      => 'Status',
                'type'     => 'switch',
                'true_value' => 1,
                'false_value' => 0,
                'wrapper'    => ['class' => 'col-6'],
                'visible'    => 'both',
                'rules'      => [
                    'boolean',
                    'required' => true,
                ],
                'show_label' => true,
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
                'name' => '',
                'column' => '',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => '',
                'wrapper' => [
                    'class' => 'col-3',
                ],
            ],
        ];
    }

    protected $fillable = ['extra', 'title', 'description', 'status'];

    protected $casts = [
        'extra' => 'array',
        'image' => 'array',
    ];


    public function afterCreateProcess()
    {
        // post-create hook
    }

    public function scopeActiveFeatures($query)
    {
        return $query->where('status', 1);
    }
}
