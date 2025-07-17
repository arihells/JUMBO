<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class ProductController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/products/{slug}",
     *      name          = "products",
     *      methods       = {"GET"}
     * )
     */
    public function products(Request $request)
    {
        $slug = $request->get('slug');

        $penitentiaries = [
            [
                'slug' => 'penit-valentim-alves-da-silva-app',
                'name' => 'Penit. “Valentim Alves da Silva” + APP',
                'address' => 'Rodovia Mamede Barreto',
                'number' => 'Km 36',
                'neighborhood' => '',
                'zipcode' => '17419-899',
                'city' => 'Álvaro de Carvalho',
                'phone' => '(14) 3484-9900'
            ],
            [
                'slug' => 'penit-i-rodrigo-dos-santos-freitas',
                'name' => 'Penit. I “Rodrigo dos Santos Freitas”',
                'address' => 'Rodovia de Acesso Assírio Rigotto',
                'number' => 'Km 1,5',
                'neighborhood' => '',
                'zipcode' => '16640-900',
                'city' => 'Balbinos',
                'phone' => '(14) 3583-9900'
            ],
            [
                'slug' => 'penit-bruno-luiz-airoldi-leite',
                'name' => 'Penit. “Bruno Luiz Airoldi Leite”',
                'address' => 'Rodovia Raposo Tavares',
                'number' => 'Km 634+240m',
                'neighborhood' => 'Via de acesso ao município de Caiuá Km 01',
                'zipcode' => '19450-901',
                'city' => 'Caiuá',
                'phone' => '(18) 3278-9050'
            ],
            [
                'slug' => 'penit-asp-adriano-aparecido-de-pieri',
                'name' => 'Penit. “ASP Adriano Aparecido de Pieri”',
                'address' => 'Estrada Municipal Eng.º Byron de Azevedo Nogueira',
                'number' => 'Km 09',
                'neighborhood' => 'Vicinal Dracena/Ouro Verde - Distrito de Jamaica',
                'zipcode' => '17900-900',
                'city' => 'Dracena',
                'phone' => '(18) 3839-6250'
            ],

            [
                'slug' => 'penit-aevp-cristiano-oliveira',
                'name' => 'Penit. “AEVP Cristiano Oliveira”',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Flórida Paulista',
                'phone' => ''
            ],
            [
                'slug' => 'penit-i-prsa-pc',
                'name' => 'Penit. I + PRSA + PC',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Gália',
                'phone' => ''
            ],
            [
                'slug' => 'penit-ii-odete-leite-de-campos-critter-rsa',
                'name' => 'Penit. II “Odete Leite de Campos Critter” RSA',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Hortolândia',
                'phone' => ''
            ],
            [
                'slug' => 'penit-orlando-brando-filinto-app',
                'name' => 'Penit. “Orlando Brando Filinto” + APP',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Iaras',
                'phone' => ''
            ],
            [
                'slug' => 'penit-i-vereador-frederico-geometti',
                'name' => 'Penit. I “Vereador Frederico Geometti”',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Lavínia',
                'phone' => ''
            ],
            [
                'slug' => 'penit-compacta-joao-augustinho-panucci',
                'name' => 'Penit. Compacta “João Augustinho Panucci”',
                'address' => '',
                'number' => '',
                'neighborhood' => '',
                'zipcode' => '',
                'city' => 'Marabá Paulista',
                'phone' => ''
            ],
        ];

        $name = null;
        $address = null;
        $number = null;
        $neighborhood = null;
        $zipcode = null;
        $city = null;
        $phone = null;

        foreach ($penitentiaries as $key => $penitentiary) {
            if($slug == $penitentiary['slug'])
            {
                $name = $penitentiary['name'];
                $address = $penitentiary['address'];
                $number = $penitentiary['number'];
                $neighborhood = $penitentiary['neighborhood'];
                $zipcode = $penitentiary['zipcode'];
                $city = $penitentiary['city'];
                $phone = $penitentiary['phone'];
            }
        }

        $this->data['name'] = $name;
        $this->data['address'] = $address;
        $this->data['number'] = $number;
        $this->data['neighborhood'] = $neighborhood;
        $this->data['zipcode'] = $zipcode;
        $this->data['city'] = $city;
        $this->data['phone'] = $phone;

        return $this->renderJUMBO('pages/product/product.html.twig');
    }
}
