<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class  Course extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener;


    protected static function boot()
    {
        parent::boot();

        static::creating(function ($course) {
            $course->slug = Str::slug($course->title);
        });

        static::updating(function ($course) {
            $course->slug = Str::slug($course->title);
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
                'name' => 'abbreviation',
                'label' => 'Abbreviation',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,

            ],
            [
                'name' => 'university',
                'label' => 'University',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,

            ],
            [
                'name' => 'degree_level',
                'label' => 'Degree Level',
                'align' => 'left',
                'type' => 'number',
                'sortable' => false,

            ],
            [
                'name' => 'semesters_count',
                'label' => 'Semesters Count',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,

            ],
            [
                'name' => 'field',
                'label' => 'Field',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,

            ],
            [
                'name' => 'duration_year',
                'label' => 'Duration Year',
                'align' => 'left',
                'type' => 'number',
                'sortable' => false,

            ],
            [
                'name' => 'duration_year',
                'label' => 'Duration Year',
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
            ]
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
                    'required' => false,
                ],
            ],
            [
                'name' => 'abbreviation',
                'label' => 'Abbreviation',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'university',
                'label' => 'University',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'degree_level',
                'label' => 'Degree Level',
                'type' => 'number',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'duration_year',
                'label' => 'Duration Year',
                'type' => 'number',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                    'numeric'
                ],
            ],
            [
                'name' => 'semesters_count',
                'label' => 'Semesters Count',
                'type' => 'number',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                    'numeric'
                ],
            ],
            [
                'name' => 'field',
                'label' => 'Field',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'skills_gained',
                'label' => 'Skills Gained',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'career_opportunities',
                'label' => 'Career Opportunities',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'learning_approach',
                'label' => 'Learning Approach ',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'industry_demand',
                'label' => 'Industry Demand',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'contents',
                'label' => 'contents',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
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

    protected $fillable = [
        'title',
        'slug',
        'abbreviation',
        'university',
        'degree_level',
        'duration_year',
        'semesters_count',
        'field',
        'skills_gained',
        'career_opportunities',
        'learning_approach',
        'industry_demand',
        'contents',
        'extra',
        'status'
    ];

    protected $casts = [
        'extra' => 'array',
        'skills_gained' => 'json',
        'career_opportunities' => 'json',
        'learning_approach' => 'json',
        'industry_demand' => 'json',
        'contents' => 'json',
        'status' => 'boolean',
    ];

    public function scopeActiveCourses($query)
    {
        return $query->where('status', 1);
    }
}
