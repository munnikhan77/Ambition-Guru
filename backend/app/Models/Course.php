<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Plank\Mediable\Mediable;
use App\Models\CourseCategory;

class  Course extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    /** Media ids keyed by content-block tag, resolved during save and applied in afterCreateProcess()/afterUpdateProcess(). */
    private array $pendingContentMedia = [];

    protected static function boot()
    {
        parent::boot();

        static::saving(function ($course) {
            $course->slug = Str::slug($course->abbreviation);
            $course->contents = $course->prepareContents($course->contents);
        });
    }

    /**
     * CrudController::store() calls this on the newly created model, inside its DB
     * transaction, once the row (and its id) already exists.
     */
    public function afterCreateProcess(): void
    {
        $this->syncPendingMedia();
    }

    /**
     * CrudController::update() calls this on the updated model, inside its DB
     * transaction — mirrors afterCreateProcess() for the edit endpoint.
     */
    public function afterUpdateProcess(): void
    {
        $this->syncPendingMedia();
    }

    private function syncPendingMedia(): void
    {
        $this->syncStructurePdf();
        $this->syncContentMedia();
    }

    /**
     * `course_structure_pdf` has no DB column — it's only ever stored via the
     * media pivot, so it must be read from the request rather than a fillable attribute.
     */
    private function syncStructurePdf(): void
    {
        if (!request()->has('course_structure_pdf')) {
            return;
        }

        $value = request()->input('course_structure_pdf');
        $mediaId = data_get($value, 'id') ?? (is_scalar($value) ? $value : null);

        $this->syncMedia($mediaId ? [$mediaId] : [], 'course_structure_pdf');
    }

    /**
     * Strip the raw uploaded media object (and its temporary signed URL) out of each
     * content block before it is persisted, keeping only a stable id/media_tag pair.
     * The actual attachment is recorded via the `mediables` pivot in syncContentMedia().
     */
    private function prepareContents(?array $contents): array
    {
        $this->pendingContentMedia = [];

        $requestHasContents = request()->has('contents');

        return collect($contents ?? [])->map(function ($block) use ($requestHasContents) {
            $id = $block['id'] ?? (string) Str::uuid();
            $mediaTag = "course_content_{$id}";

            if ($requestHasContents) {
                $this->pendingContentMedia[$mediaTag] = data_get($block, 'media.id') ?? $block['media_id'] ?? null;
            }

            return [
                'id' => $id,
                'title' => $block['title'] ?? null,
                'description' => $block['description'] ?? null,
                'media_tag' => $mediaTag,
            ];
        })->values()->all();
    }

    private function syncContentMedia(): void
    {
        foreach ($this->pendingContentMedia as $tag => $mediaId) {
            $this->syncMedia($mediaId ? [$mediaId] : [], $tag);
        }

        $this->pendingContentMedia = [];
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
                'name' => 'field',
                'label' => 'Field',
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
                'name'    => 'category_id',
                'label'   => 'Category',
                'type'    => 'slot',
                'wrapper' => ['class' => 'col-6'],
            ],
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
                'name' => 'abbreviation',
                'label' => 'Abbreviation',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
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
                    'required' => true,
                ],
            ],
            [
                'name' => 'degree_level',
                'label' => 'Degree Level',
                'type' => 'text',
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
                    'required' => true,
                ],
            ],
            [
                'name' => 'skills_gained',
                'label' => 'Skills Gained',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-6',
                ],
            ],
            [
                'name' => 'career_opportunities',
                'label' => 'Career Opportunities',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-6',
                ],
            ],
            [
                'name' => 'learning_approach',
                'label' => 'Learning Approach',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-6',
                ],
            ],
            [
                'name' => 'industry_demand',
                'label' => 'Industry Demand',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-6',
                ],
            ],
            [
                'name' => 'contents',
                'label' => 'Contents',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-12',
                ],
            ],
             [
                'name' => 'course_structure_pdf',
                'label' => 'Course Structure PDF',
                'type' => 'upload',
                'wrapper' => [
                    'class' => 'col-12',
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
        'category_id',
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
        'contents' => 'array',
        'status' => 'boolean',
    ];

    public function scopeActiveCourses($query)
    {
        return $query->where('status', 1);
    }

    /** A course belongs to one category. */
    public function category()
    {
        return $this->belongsTo(CourseCategory::class, 'category_id');
    }
}
