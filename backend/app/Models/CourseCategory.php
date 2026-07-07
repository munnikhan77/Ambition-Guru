<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;

class CourseCategory extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener;

    protected $table = 'course_categories';

    public static function getColumns(): array
    {
        return [
            [
                'name'     => 'sn',
                'label'    => 'SN',
                'align'    => 'left',
                'type'     => 'text',
                'sortable' => false,
            ],
            [
                'name'     => 'name',
                'label'    => 'Name',
                'align'    => 'left',
                'type'     => 'text',
                'sortable' => false,
            ],
            [
                'name'     => 'sort_order',
                'label'    => 'Sort Order',
                'align'    => 'left',
                'type'     => 'text',
                'sortable' => false,
            ],
            [
                'name'     => 'is_active',
                'label'    => 'Active',
                'align'    => 'left',
                'type'     => 'boolean',
                'sortable' => false,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name'    => 'name',
                'label'   => 'Category Name',
                'type'    => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules'   => ['required' => true],
            ],
            [
                'name'    => 'sort_order',
                'label'   => 'Sort Order',
                'type'    => 'number',
                'wrapper' => ['class' => 'col-6'],
            ],
            [
                'name'        => 'is_active',
                'label'       => 'Active',
                'type'        => 'switch',
                'true_value'  => 1,
                'false_value' => 0,
                'wrapper'     => ['class' => 'col-6'],
                'rules'       => ['boolean', 'required' => true],
            ],
        ];
    }

    public static function getTableMetas(): array
    {
        return [
            'add_button'     => true,
            'refresh_button' => true,
            'export_button'  => true,
            'filter_button'  => true,
        ];
    }

    public static function getFilters(): array
    {
        return [
            [
                'name'     => 'Search',
                'column'   => 'name',
                'type'     => 'text',
                'relation' => 'where',
                'dense'    => true,
                'label'    => 'Search by name',
                'wrapper'  => ['class' => 'col-3'],
            ],
        ];
    }

    protected $fillable = [
        'name',
        'sort_order',
        'is_active',
        'extra',
    ];

    protected $casts = [
        'extra'      => 'array',
        'is_active'  => 'boolean',
        'sort_order' => 'integer',
    ];

    /** A category has many courses. */
    public function courses()
    {
        return $this->hasMany(Course::class, 'category_id');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', 1);
    }
}
