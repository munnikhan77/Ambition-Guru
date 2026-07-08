<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;

class  Testimonial extends Model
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
                'name' => 'student_name',
                'label' => 'Student Name',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'student_designation',
                'label' => 'Student Designation',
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
                'name' => 'student_name',
                'label' => 'Student Name',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'student_designation',
                'label' => 'Student Designation',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'testimonial',
                'label' => 'Testimonial',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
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
            ]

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

    protected $fillable = ['extra', 'student_name', 'student_designation', 'testimonial', 'status'];

    protected $casts = [
        'extra' => 'array',
        'image' => 'array',
        'status' => 'integer',
    ];

    public function setStatusAttribute($value): void
    {
        $this->attributes['status'] = filter_var($value, FILTER_VALIDATE_BOOLEAN);
    }

    public function scopeActiveTestimonials($query)
    {
        return $query->where('status', 1);
    }
}
